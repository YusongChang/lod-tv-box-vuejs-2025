import axios from "axios";
import { chtURL } from "./config/baseURL";
import { handleStatus } from '../composition_api';

//Cht 中華電信

const inforBranchRequest = axios.create({
    baseURL: `${chtURL}/`,
});
inforBranchRequest.interceptors.request.use(
    (config) => {
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);
inforBranchRequest.interceptors.response.use(
    (response) => {
        // console.log("postInforBran response:", JSON.stringify(response));
        return response;
    },
    (error) => {
        console.log("postInforBran error:", JSON.stringify(error.response));
        handleStatus(error.response.status, error.response.data.error.message);
        return Promise.reject(error);
    }
);
export const postInforBranch = (userData) => inforBranchRequest.post('api/branchschool/login', userData)
export const postBranchLogout = (data) => inforBranchRequest.post('api/branchschool/logout', data)