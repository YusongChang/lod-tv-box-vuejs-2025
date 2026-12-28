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
        handleStatus(response.status, response.data.message);
        return response;
    },
    (error) => {
        console.log('postQuestionnaireSubmit Error:', JSON.stringify(error));
        handleStatus(error.response.status, error.response.data.message);
        return Promise.reject(error);
    }
);
export const postQuestionnaireSubmit = (payload) => request.post(`/survey/submit`, payload);