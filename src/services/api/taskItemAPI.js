// src/services/api/taskItemAPI.js
import { get, create, edit, del } from "../../utils/request";



export const getAllTaskItems = async () => await get("/TaskItem/GetAll");

export const createTaskItem = async (data) => await create("/TaskItem/Create", data);

export const updateTaskItem = async (id, data) => await edit(`/TaskItem/Update/${id}`, data);

export const deleteTaskItem = async (id) => await del(`/TaskItem/Delete/${id}`);

export const getTaskItemsByTaskListId = async (taskListId) => 
  await get(`/TaskItem/GetTaskItemsByTaskListId?taskListId=${taskListId}`);