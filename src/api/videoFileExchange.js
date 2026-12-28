import axios from "axios";
import { juruiOld2NewURL } from "./config/baseURL";

// 傳訊 API Get

const request = axios.create({
    baseURL: `${juruiOld2NewURL}/`,
});
request.interceptors.request.use(
    (config) => {
        // console.log("請求發起前", config);

        return config;
    },
    (error) => {
        // console.log(error.response);
        return Promise.reject(error);
    }
);
request.interceptors.response.use(
    (response) => {
        // console.log("請求發起後 : ", JSON.stringify(response));
        return response;
    },
    (error) => {
        // console.log("請求發起後 : ", JSON.stringify(error));
        return Promise.reject(error);
    }
);

/** 單筆舊E化編碼轉新編碼 */
export const videoFileExchange = (payload) => request.post(`legacy/convert`, payload);