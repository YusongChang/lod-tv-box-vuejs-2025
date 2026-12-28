import axios from "axios";
import { juruiURL } from "./config/baseURL";
// import { handleStatus } from '../composition_api'; //xml to js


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
        console.log('postLoginStatistics Error:', JSON.stringify(error));
        // handleStatus(error.response.status, error.response.data.error.message);
        return Promise.reject(error);
    }
);

export const postLoginStatistics = (payload) => request.post('back/permission_login_record.php', payload)