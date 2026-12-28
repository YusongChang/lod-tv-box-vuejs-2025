import axios from "axios";
import { chtURL } from "./config/baseURL";
import { handleStatus } from '../composition_api';

//Cht 中華電信

const loginChtRequest = axios.create({
    baseURL: `${chtURL}/`,
});
loginChtRequest.interceptors.request.use(
    (config) => {
        // console.log("請求發起前" + JSON.stringify(config));
        return config;
    },
    (error) => {
        // console.log("請求發起前" + + JSON.stringify(error));
        return Promise.reject(error);
    }
);
loginChtRequest.interceptors.response.use(
    (response) => {
        return response;
    },
    (error) => {
        console.log("postInforLogin:", JSON.stringify(error.response));
        handleStatus(error.response.status, error.response.data.error.message);
        return Promise.reject(error);
    }
);
export const postInforLogin = (userData) => loginChtRequest.post('api/lod/login', userData)