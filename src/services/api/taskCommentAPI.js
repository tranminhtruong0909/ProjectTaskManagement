// src/services/api/taskCommentAPI.js
import { get, create, edit, del } from "../../utils/request";

// Lấy tất cả comment của một task
export const getTaskCommentsByTaskId = async (taskId) => {
  return await get(`/TaskComment/GetByTaskItemIdAsync/${taskId}`);
};

// Tạo mới comment
export const createTaskComment = async (data) => {
  // data = { taskId, boardMemberId, content }
  return await create("/TaskComment/Create", data);
};

// Xóa comment (soft delete nếu BE hỗ trợ, hoặc hard delete)
export const deleteTaskComment = async (id) => {
  return await del(`/TaskComment/Delete/${id}`);
};

// Các hàm khác nếu cần
export const getAllTaskComments = async () => {
  return await get("/TaskComment/GetAll");
};

export const getTaskCommentById = async (id) => {
  return await get(`/TaskComment/GetById/${id}`);
};

export const updateTaskComment = async (id, data) => {
  return await edit(`/TaskComment/Update/${id}`, data);
};