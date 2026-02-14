import { create } from "../../utils/request";


export const login = async (data) => {
    return await create("/Authen/login", data);
}; 
export const register = async (data) => { 
    return await create("/Authen/register", data);
};


