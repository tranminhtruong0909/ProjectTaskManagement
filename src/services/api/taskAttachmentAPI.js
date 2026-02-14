// src/services/api/taskAttachmentAPI.js
import { get, create, del } from "../../utils/request";

// Lấy attachment theo taskId
export const getAttachmentsByTaskId = async (taskId) => {
  return await get(`/Attachment/GetByTaskItemIdAsync/${taskId}`);
};

// Tạo attachment (multipart)
export const createAttachment = async (formData) => {
  return await create("/Attachment/Create", formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });
};

// Xóa attachment
export const deleteAttachment = async (id) => {
  return await del(`/Attachment/Delete/${id}`);
};