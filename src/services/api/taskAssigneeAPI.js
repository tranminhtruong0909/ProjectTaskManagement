// src/services/api/taskAssigneeAPI.js
import { get, create, edit, del } from "../../utils/request";

// Lấy tất cả assignee của một task (dùng chính)
export const getTaskAssigneesByTaskId = async (taskId) => {
  return await get(`/TaskAssignee/GetByTaskItemIdAsync/${taskId}`);
};

// Tạo mới assignee (giao việc cho thành viên)
export const createTaskAssignee = async (data) => {
  // data = { taskId, boardMemberId }
  return await create("/TaskAssignee/Create", data);
};

// Xóa assignee (hủy giao việc)
export const deleteTaskAssignee = async (id) => {
  return await del(`/TaskAssignee/Delete/${id}`);
};

// Các hàm khác nếu cần sau này
export const getAllTaskAssignees = async () => {
  return await get("/TaskAssignee/GetAll");
};

export const getTaskAssigneeById = async (id) => {
  return await get(`/TaskAssignee/GetById/${id}`);
};

export const updateTaskAssignee = async (id, data) => {
  return await edit(`/TaskAssignee/Update/${id}`, data);
};