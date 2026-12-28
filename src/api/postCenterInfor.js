import axios from "axios";
import { centerURL } from "./config/baseURL";

const request = axios.create({
    baseURL: `${centerURL}/`,
});
request.interceptors.request.use(
    (config) => {
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);
request.interceptors.response.use(
    response => {
        // console.log('inforCenter response: ', JSON.stringify(response));
        return response;
    },
    error => {
        console.log('inforCenter Error: ', JSON.stringify(error));
        return error;
    }
);
export const postCenterInfor = (payload) => request.post(`/client/login/log`, payload);
export const postCenterLogOut = (payload) => request.post(`/client/login/log`, payload);