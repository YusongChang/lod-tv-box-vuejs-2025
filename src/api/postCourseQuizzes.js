import axios from "axios";
import { chtURL } from "./config/baseURL";
import { handleStatus } from '../composition_api';

// cht 中華電信

const chtRequest = axios.create({
    baseURL: `${chtURL}/`,
});
chtRequest.interceptors.request.use(
    (config) => {
        // console.log("Course quizzes 請求發起前", JSON.stringify(config));
        if(sessionStorage.getItem('token')){
            config.headers.Authorization = `Bearer ${sessionStorage.getItem('token')}`;
        }
        return config;
    },
    (error) => {
        // console.log(error.response);
        return Promise.reject(error);
    }
);
chtRequest.interceptors.response.use(
    (response) => {
        // console.log("Course quizzes 請求發起後 : ", JSON.stringify(response));
        return response;
    },
    (error) => {
        // console.log("請求發起後 : ", error);
        handleStatus(error.response.status, error.response.data.error.message);
        return Promise.reject(error);
    }
);

export const postCourseQuizzes = (payload) => chtRequest.post(`api/learning/quizzes-by-lesson/${payload.lesson_hid}`, payload.data);