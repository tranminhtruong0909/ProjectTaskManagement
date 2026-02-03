using ProjectTaskManagement.Infrastructure;
using Microsoft.EntityFrameworkCore;
using ProjectTaskManagement.Application.Configurations;
using ProjectTaskManagement.Infrastructure.Configurations;

var builder = WebApplication.CreateBuilder(args);

// DbContext
builder.Services.AddDbContext<ApplicationDbContext>(options =>
    options.UseSqlServer(builder.Configuration.GetConnectionString("DefaultConnection")));

// DI
builder.Services.AddApplicationServices();
builder.Services.AddInfrastructureServices();

/* Gemini config */
builder.Services.AddHttpClient();
builder.Services.AddControllers()
    .AddJsonOptions(options =>
    {
        options.JsonSerializerOptions.PropertyNameCaseInsensitive = true;
    });

// Add services to the container.
builder.Services.AddControllers();
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen();

// === THÊM CORS ĐỂ FIX LỖI 405 OPTIONS + SUPPORT COOKIE ===
builder.Services.AddCors(options =>
{
    options.AddPolicy("AllowAllWithCredentials", policy =>
    {
        policy
            .SetIsOriginAllowed(_ => true) // cho phép tất cả origin + port
            .AllowAnyMethod()
            .AllowAnyHeader()
            .AllowCredentials();
    });
});

var app = builder.Build();

// Configure the HTTP request pipeline.
if (app.Environment.IsDevelopment())
{
    app.UseSwagger();
    app.UseSwaggerUI();
}

app.UseHttpsRedirection();

// === QUAN TRỌNG: UseCors phải ở TRƯỚC UseAuthorization ===
app.UseCors("AllowAllWithCredentials");

app.UseAuthorization();

app.MapControllers();

app.Run();

