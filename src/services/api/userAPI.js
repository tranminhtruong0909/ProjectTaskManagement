import { get, create, edit, del } from "../../utils/request";

export const getAllUsers = async () => {
    return await get("/User/GetAll");
};

export const getUserById = async (id) => {
    return await get(`/User/GetById/${id}`);
};

export const createUser = async (data) => {
    return await create("/User/Create", data);
};

export const updateUser = async (id, data) => {
    return await edit(`/User/Update/${id}`, data);
};

export const deleteUser = async (id) => {
    return await del(`/User/Delete/${id}`);
};

export const saveUserChanges = async (data) => {
    return await create("/User/SaveChanges", data);
};