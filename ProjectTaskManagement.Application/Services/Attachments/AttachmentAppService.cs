using Microsoft.Extensions.Configuration;
using Supabase;
using ProjectTaskManagement.Domain.Entities;
using ProjectTaskManagement.Application.Services.Attachments.Dtos;
using ProjectTaskManagement.Infrastructure.Interfaces;
using Microsoft.EntityFrameworkCore;
using System;
using System.IO;
using System.Threading.Tasks;

namespace ProjectTaskManagement.Application.Services.Attachments
{
    public class AttachmentAppService : IAttachmentAppService
    {
        private readonly IAttachmentRepository _repo;
        private readonly Client _supabaseClient;
        private readonly string _bucketName;

        public AttachmentAppService(
            IAttachmentRepository repo,
            IConfiguration configuration)
        {
            _repo = repo;

            var supabaseUrl = configuration["Supabase:Url"]
                ?? throw new InvalidOperationException("Supabase:Url chưa được cấu hình trong appsettings.json");

            var supabaseAnonKey = configuration["Supabase:AnonKey"]
                ?? throw new InvalidOperationException("Supabase:AnonKey chưa được cấu hình trong appsettings.json");

            _bucketName = configuration["Supabase:BucketName"] ?? "ATTACHMENTS"; // sửa hoa nếu bucket của bạn là ATTACHMENTS

            _supabaseClient = new Client(supabaseUrl, supabaseAnonKey);
        }

        // Các method cũ giữ nguyên
        public Task AddAsync(Attachment entity)
        {
            return _repo.AddAsync(entity);
        }


        public IQueryable<Attachment> GetAll()
        {
            return _repo.GetAll();
        }

        public Task<Attachment?> GetByIdAsync(int id)
        {
            return _repo.GetByIdAsync(id);
        }

        public Task<List<Attachment>> GetByTaskItemIdAsync(int taskItemId)
        {
            return _repo.GetByTaskItemIdAsync(taskItemId);
        }

        public Task UpdateAsync(Attachment entity)
        {
            return _repo.UpdateAsync(entity);
        }

        // Tạo Attachment kèm upload file (có sub-folder Attachment_{Id}, giữ tên file gốc)
        public async Task<Attachment> CreateWithFileAsync(CreateAttachmentDto dto)
        {
            if (dto.File == null || dto.File.Length == 0)
            {
                throw new ArgumentException("Không có file được upload.");
            }

            string tempFilePath = string.Empty;

            // 1. Tạo entity Attachment (metadata)
            var attachment = new Attachment
            {
                TaskId = dto.TaskId,
                BoardMemberId = dto.BoardMemberId,
                OriginalFilename = dto.File.FileName,
                MimeType = dto.File.ContentType ?? "application/octet-stream",
                FileSize = dto.File.Length,
                UploadedAt = DateTime.UtcNow,
                Filename = Path.GetFileNameWithoutExtension(dto.File.FileName)
            };

            try
            {
                // 2. Insert vào DB để sinh Id
                await _repo.AddAsync(attachment);

                // Reload để lấy Id chính xác
                attachment = await _repo.GetByIdAsync(attachment.Id)
                    ?? throw new InvalidOperationException("Không lấy được Attachment sau khi insert. Kiểm tra repository AddAsync có gọi SaveChangesAsync không.");

                if (attachment.Id <= 0)
                {
                    throw new InvalidOperationException("Attachment Id không được sinh sau insert.");
                }

                // 3. Xây dựng đường dẫn mới: folder / sub-folder / tên file gốc
                var taskFolder = $"Attachment_TaskItem_{dto.TaskId}";
                var attachmentSubFolder = $"Attachment_{attachment.Id}";
                var originalFileName = dto.File.FileName; // Giữ nguyên tên file gốc
                var fullPathInBucket = $"{taskFolder}/{attachmentSubFolder}/{originalFileName}";

                // 4. Tạo file tạm trên disk
                tempFilePath = Path.GetTempFileName();

                await using (var tempStream = new FileStream(tempFilePath, FileMode.Create))
                {
                    await dto.File.CopyToAsync(tempStream);
                }

                // 5. Upload lên Supabase
                var bucket = _supabaseClient.Storage.From(_bucketName);
                await bucket.Upload(
                    tempFilePath,
                    fullPathInBucket,
                    new Supabase.Storage.FileOptions
                    {
                        ContentType = dto.File.ContentType ?? "application/octet-stream",
                        CacheControl = "3600",
                        Upsert = false
                    });

                // 6. Lấy public URL và gán vào entity
                attachment.FileUrl = bucket.GetPublicUrl(fullPathInBucket);

                // 7. Update DB với FileUrl
                await _repo.UpdateAsync(attachment);

                return attachment;
            }
            catch (DbUpdateException dbEx)
            {
                if (attachment.Id > 0)
                {
                    await _repo.DeleteAsync(attachment.Id);
                }
                var inner = dbEx.InnerException?.Message ?? dbEx.Message;
                throw new Exception($"Lỗi lưu DB: {inner} (Id: {attachment.Id})", dbEx);
            }
            catch (Exception ex)
            {
                if (attachment.Id > 0)
                {
                    await _repo.DeleteAsync(attachment.Id);
                }
                throw new Exception($"Lỗi upload hoặc xử lý: {ex.Message} (Id: {attachment.Id})", ex);
            }
            finally
            {
                // Luôn xóa file tạm nếu tồn tại
                if (!string.IsNullOrEmpty(tempFilePath) && File.Exists(tempFilePath))
                {
                    try
                    {
                        File.Delete(tempFilePath);
                    }
                    catch (Exception ex)
                    {
                        Console.WriteLine($"Lỗi xóa file tạm: {ex.Message}");
                    }
                }
            }
        }

        // Override DeleteAsync để xóa cả file trên Storage
        public new async Task DeleteAsync(int id)
        {
            var attachment = await _repo.GetByIdAsync(id);
            if (attachment == null)
            {
                return; // Không tồn tại → bỏ qua
            }

            // Xóa file trên Supabase nếu có FileUrl
            if (!string.IsNullOrEmpty(attachment.FileUrl))
            {
                try
                {
                    var bucket = _supabaseClient.Storage.From(_bucketName);

                    // Parse path từ URL public
                    var uri = new Uri(attachment.FileUrl);
                    var fullPath = uri.AbsolutePath.TrimStart('/'); // ví dụ: storage/v1/object/public/ATTACHMENTS/...

                    // Bỏ prefix Supabase
                    var pathToDelete = fullPath.Replace("storage/v1/object/public/", "", StringComparison.OrdinalIgnoreCase);

                    // Nếu có prefix bucket, cắt bỏ
                    if (pathToDelete.StartsWith(_bucketName + "/", StringComparison.OrdinalIgnoreCase))
                    {
                        pathToDelete = pathToDelete.Substring(_bucketName.Length + 1);
                    }

                    // *** BỔ SUNG QUAN TRỌNG: Decode URL để khôi phục khoảng trắng và ký tự đặc biệt ***
                    pathToDelete = Uri.UnescapeDataString(pathToDelete);

                    // Xóa file bằng path đã decode
                    await bucket.Remove(pathToDelete);

                    Console.WriteLine($"Đã xóa file trên Storage: {pathToDelete}");
                }
                catch (Exception ex)
                {
                    Console.WriteLine($"Lỗi xóa file trên Supabase (Id {id}): {ex.Message}");
                }
            }

            // Xóa record trong DB
            await _repo.DeleteAsync(id);
        }
    }
}