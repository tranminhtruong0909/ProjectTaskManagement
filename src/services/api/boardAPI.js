// src/services/api/workspaceAPI.js
import { get, create, edit, del } from "../../utils/request";

export const getAllBoards = async () => {
  return await get("/Board/GetAll");
};

export const createBoard = async (currenUserId, data) => {
  return await create(`/Board/Create?currenUserId=${currenUserId}`, data);
};

export const updateBoard = async (id, data) => {
    return await edit(`/Board/Update/${id}`, data);
};

export const deleteBoard = async (id) => {
    return await del(`/Board/Delete/${id}`);
};

export const getBoardsByWorkspaceId = async (workspaceId) => {
  return await get(`/Board/GetBoardsByWorkspaceId/${workspaceId}`);
};

export const getBoardsByUserId = async (userId) => {
  return await get(`/Board/GetBoardsByUserId?userId=${userId}`);
};