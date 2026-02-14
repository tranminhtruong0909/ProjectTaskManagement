// src/services/api/boardmemberAPI.js
import { get, create, edit, del } from "../../utils/request";

export const getAllBoardMember = async () => {
  return await get("/BoardMember/GetAll");
};

export const createBoardMember = async (data) => {
  return await create("/BoardMember/Create", data);
};

// Dùng để cập nhật role (và các field khác nếu cần)
export const updateBoardMember = async (id, data) => {
  return await edit(`/BoardMember/Update/${id}`, data);
};

export const deleteBoardMember = async (id) => {
  return await del(`/BoardMember/Delete/${id}`);
};
export const getBoardMembersByBoardId = async (boardId) => {
  return await get(`/BoardMember/GetBoardMembersByBoardId/${boardId}`);
};