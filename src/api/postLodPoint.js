import axios from "axios";
import { juruiURL } from "./config/baseURL";
import { handleStatus } from '../composition_api';

// server 扣點判斷

const request = axios.create({
    baseURL: `${juruiURL}/`,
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
        if (response.status !== 201) {
            handleStatus(response.status, response.data.success.message);
        } else {
            console.log("訊息:", response.data.success.message);
        }
        return response;
    },
    (error) => {
        // console.log("錯誤訊息:", JSON.stringify(error));
        return Promise.reject(error);
    }
);
export const postLodPoint = (payload) => request.post(`back/addPoint.php`, payload); // 2022-09-12 改成增加點數