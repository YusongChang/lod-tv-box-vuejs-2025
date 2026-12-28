import axios from "axios";
import { juruiQuestionURL } from "./config/baseURL";
import { handleStatus } from '../composition_api';

const request = axios.create({
    baseURL: `${juruiQuestionURL}/`,
});
request.interceptors.request.use(
    (config) => {
        // console.log("請求發起前", config);
        // if (sessionStorage.getItem('cht_token')) {
        //     config.headers.Authorization = `Bearer ${sessionStorage.getItem('cht_token')}`;
        // }
        return config;
    },
    (error) => {
        // console.log(error.response);
        return Promise.reject(error);
    }
);
request.interceptors.response.use(
    (response) => {
        // console.log("請求發起後 : ", response);
        return response;
    },
    (error) => {
        // console.log("請求發起後 : ", error.response);
        handleStatus(error.response.status, error.response.data.message);
        return Promise.reject(error);
    }
);

export const getQuestionFillData = (payload) => request.get(`/survey/data/` + payload.id);