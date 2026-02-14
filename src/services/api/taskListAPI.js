// src/services/api/taskListAPI.js
import { get, create, edit, del } from "../../utils/request";

export const getAllTaskLists = async () => await get("/TaskList/GetAll");

export const createTaskList = async (data) => await create("/TaskList/Create", data);

export const updateTaskList = async (id, data) => await edit(`/TaskList/Update/${id}`, data);

export const deleteTaskList = async (id) => await del(`/TaskList/Delete/${id}`);

export const getTaskListsByBoardId = async (boardId) => {
  return await get(`/TaskList/GetTaskListByBoardId?boardId=${boardId}`); // ← Sửa đúng route
};