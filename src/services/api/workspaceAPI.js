// src/services/api/workspaceAPI.js
import { get, edit } from "../../utils/request"; // giả sử bạn có put method



export const getWorkspaceById = async (userId) => {
  return await get(`/Workspace/GetByUserId?userId=${userId}`);
};

export const updateWorkspace = async (workspaceId, data) => {
  return await edit(`/Workspace/Update/${workspaceId}`, data);
};