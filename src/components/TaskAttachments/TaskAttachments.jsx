// src/components/Task/TaskAttachments/TaskAttachments.jsx
import React, { useEffect, useState } from "react";
import { Button, List, message, Upload, Spin } from "antd";
import {
  PaperClipOutlined,
  DeleteOutlined,
  FilePdfOutlined,
  FileImageOutlined,
  FileWordOutlined,
  FileExcelOutlined,
  FileUnknownOutlined,
  PlusOutlined,
} from "@ant-design/icons";
import { useSelector, useDispatch } from "react-redux";
import {
  fetchAttachmentsByTask,
  addAttachment,
  removeAttachment,
} from "@/store/slices/taskAttachmentSlice";

const { Dragger } = Upload;

const TaskAttachments = ({ taskId }) => {
  const dispatch = useDispatch();

  const allAttachments = useSelector(
    (state) => state.taskAttachment.attachmentsByTask[taskId] || []
  );
  const loading = useSelector((state) => state.taskAttachment.loading);

  const [showUpload, setShowUpload] = useState(false);
  const [uploading, setUploading] = useState(false);

  // Lọc chỉ hiển thị attachment chưa xóa (isDeleted === false)
  const attachments = allAttachments.filter((att) => !att.isDeleted);

  // Fetch attachments khi component mount hoặc taskId thay đổi
  useEffect(() => {
    if (taskId) {
      dispatch(fetchAttachmentsByTask(taskId));
    }
  }, [taskId, dispatch]);

  // Helper: Lấy icon theo loại file
  const getFileIcon = (mimeType, fileName) => {
    const ext = fileName?.split(".").pop()?.toLowerCase();

    if (mimeType?.startsWith("image/") || ["jpg", "jpeg", "png", "gif"].includes(ext)) {
      return <FileImageOutlined style={{ color: "#1890ff", fontSize: 24 }} />;
    }
    if (ext === "pdf" || mimeType === "application/pdf") {
      return <FilePdfOutlined style={{ color: "#f5222d", fontSize: 24 }} />;
    }
    if (["doc", "docx"].includes(ext) || mimeType?.includes("wordprocessingml")) {
      return <FileWordOutlined style={{ color: "#2f54eb", fontSize: 24 }} />;
    }
    if (["xls", "xlsx"].includes(ext) || mimeType?.includes("spreadsheetml")) {
      return <FileExcelOutlined style={{ color: "#52c41a", fontSize: 24 }} />;
    }
    return <FileUnknownOutlined style={{ color: "#8c8c8c", fontSize: 24 }} />;
  };

  // Upload file
  const handleUpload = async ({ file }) => {
    setUploading(true);
    try {
      const formData = new FormData();
      formData.append("File", file);
      formData.append("TaskId", taskId);
      formData.append("BoardMemberId", 35); // Thay bằng boardMemberId thật (lấy từ Redux/localStorage)

      await dispatch(addAttachment(formData)).unwrap();
      message.success("Đã đính kèm file thành công");
      setShowUpload(false); // Ẩn ô upload sau khi thành công
    } catch (err) {
      message.error("Đính kèm file thất bại");
      console.error(err);
    } finally {
      setUploading(false);
    }
  };

  // Xóa attachment
  const handleDelete = async (id) => {
    try {
      await dispatch(removeAttachment(id)).unwrap();
      message.success("Đã xóa file đính kèm");
    } catch (err) {
      message.error("Xóa file thất bại");
    }
  };

  // Format ngày
  const formatDate = (dateStr) => {
    if (!dateStr) return "";
    const date = new Date(dateStr);
    return `Đã thêm ${date.toLocaleTimeString("vi-VN", {
      hour: "2-digit",
      minute: "2-digit",
    })} ${date.toLocaleDateString("vi-VN")}`;
  };

  return (
    <section className="mt-6 border-t pt-6">
      {/* Tiêu đề + Nút Thêm tệp */}
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-semibold text-lg">
          Các tập tin đính kèm {attachments.length > 0 && `(${attachments.length})`}
        </h3>

        <Button
          type="primary"
          icon={<PlusOutlined />}
          onClick={() => setShowUpload(!showUpload)}
        >
          Thêm tệp
        </Button>
      </div>

      {/* Ô upload (chỉ hiển thị khi nhấn nút Thêm tệp) */}
      {showUpload && (
        <div className="mb-6 ant-upload-wrapper">
          <Dragger
            name="file"
            customRequest={handleUpload}
            showUploadList={false}
            disabled={uploading}
            accept=".pdf,.doc,.docx,.xls,.xlsx,.jpg,.jpeg,.png,.gif" // Giới hạn loại file
          >
            <p className="ant-upload-drag-icon">
              <PaperClipOutlined />
            </p>
            <p className="ant-upload-text">
              Kéo thả file vào đây hoặc <span className="text-blue-500">chọn file</span>
            </p>
            <p className="ant-upload-hint">Hỗ trợ: PDF, Word, Excel, hình ảnh</p>
          </Dragger>
        </div>
      )}

      {/* Danh sách attachments */}
      {loading || uploading ? (
        <div className="flex justify-center py-10">
          <Spin />
        </div>
      ) : attachments.length === 0 ? (
        <div className="text-center py-12 text-gray-500">
          <PaperClipOutlined style={{ fontSize: 56, color: "#d9d9d9" }} />
          <p className="mt-4">Chưa có tập tin đính kèm nào</p>
        </div>
      ) : (
        <List
          className="mt-6"
          dataSource={attachments}
          renderItem={(item) => (
            <List.Item
              actions={[
                <a
                  href={item.fileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-600 hover:text-blue-800"
                >
                  Tải xuống
                </a>,
                <Button
                  type="text"
                  danger
                  icon={<DeleteOutlined />}
                  onClick={() => handleDelete(item.id)}
                >
                  Xóa
                </Button>,
              ]}
            >
              <List.Item.Meta
                avatar={
                  <div className="w-12 h-12 bg-gray-100 rounded flex items-center justify-center text-2xl">
                    {getFileIcon(item.mimeType, item.originalFilename)}
                  </div>
                }
                title={
                  <a
                    href={item.fileUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-600 hover:underline"
                  >
                    {item.originalFilename}
                  </a>
                }
                description={formatDate(item.uploadedAt)}
              />
            </List.Item>
          )}
        />
      )}
    </section>
  );
};

export default TaskAttachments;