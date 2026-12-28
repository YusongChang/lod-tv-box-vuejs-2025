import axios from "axios";
import { juruiURL } from "./config/baseURL";
import { handleStatus } from '../composition_api'; //xml to js


const request = axios.create({
    baseURL: `${juruiURL}/`,
});
request.interceptors.request.use(
    (config) => {
        // console.log("請求發起前" + JSON.stringify(config));
        return config;
    },
    (error) => {
        // console.log("請求發起前" + + JSON.stringify(error));
        return Promise.reject(error);
    }
);
request.interceptors.response.use(
    (response) => {
        return response;
    },
    (error) => {
        handleStatus(error.response.status, error.response.data.error.message);
        return Promise.reject(error);
    }
);

export const getLoginStatistics = (payload) => request.get('back/permission_login_record.php', { params: { syntax: payload.syntax } })