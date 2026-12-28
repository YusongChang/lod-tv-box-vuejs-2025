import Vue from 'vue'
import VueSweetalert2 from 'vue-sweetalert2'; //beautiful alert
import 'sweetalert2/dist/sweetalert2.min.css';
Vue.use(VueSweetalert2);
const swal = Vue.swal;

/**
 * 伺服器回應處理
 * @param {Integer} status 狀態碼 
 * @param {String} msg 訊息 
 */
const handleStatus = (status, msg) => {
    // console.log(JSON.stringify(msg));
    switch (status) {
        case 200:
        case 201:
            swalMessage("success", msg, 1500, false);
            break;
        case 202:
            swalMessage("warning", msg, 0, true);
            break;
        case 400:
            swalMessage("error", msg, 1500, false);
            break;
        case 401:
            // swalMessage("error", "警告!帳號已從另一個裝置登入", 1500, false);
            break;
        default:
            swalMessage("error", msg ? msg : "未知錯誤，請聯絡技術人員", 0, true);
            break;
    }
}

/**
 * 對話框
 * @param {String} icon 
 * @param {String} msg 
 * @param {Integer} timer 
 * @param {Boolean} showConfirm 
 */
function swalMessage(icon, msg, timer, showConfirm) {

    swal({
        text: msg,
        icon: icon,
        confirmButtonColor: 'blue',
        timer: timer,
        showConfirmButton: showConfirm,
    })
}

export {
    handleStatus
}