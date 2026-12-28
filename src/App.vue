<template>
  <v-app :style="{ background: $vuetify.theme.themes.dark.background }">
    <Navbar ref="navEvent" @auth="unAuth" />
    <v-main>
      <router-view @pageEvent="handleEvent"></router-view>
    </v-main>
    <!-- <Footer ref="footerEvent" /> -->
  </v-app>
</template>
<script>
import Navbar from "./components/Navbar";
import { mapGetters } from "vuex";
// import Footer from "./components/Footer";
export default {
  name: "App",
  components: {
    Navbar,
    // Footer,
  },
  data: () => ({
    disabledList: ["Home", "ClassList"], // 不能上一頁的頁面
    sec: 1, // 初始 1 sec
    fullPage: true,
    loadingEl: null,
    timeOut: null,
    inter: null,
    email: null,
    reInterval: null,
    reInterSec: 120,
    timerInterval: null,
  }),
  computed: {
    ...mapGetters({
    }),
    routerName() {
      return this.$route.name;
    },
  },
  watch: {
  },
  methods: {
    handleEvent(eventSource) {
      if (eventSource.loginData !== undefined) {
        let evData = eventSource.loginData;
        let isHome = eventSource.isHome;

        if (evData !== "logout") {
          this.$refs.navEvent.loginData(evData);
        } else if (evData === "logout") {
          this.$refs.navEvent.signout(evData, isHome);
        }
      } else if (
        eventSource.auth !== undefined &&
        eventSource.auth === "validate"
      ) {
        this.$refs.navEvent.authValidation(false);
      }
    },
    loading(isDelay = true) {
      // 建議做成 componet 不依賴 Event Bus
      this.loadingEl = this.$loading.show({
        isFullPage: this.fullPage,
        canCancel: false,
        loader: "dots",
        color: "orange",
        opacity: 0.3,
      });

      if (isDelay) this.ApiDelay(); // 需延遲等待 API 回應
    },
    loadClose() {
      this.loadingEl.hide(); // 關閉 loading
      clearTimeout(this.timeOut);
    },
    ApiDelay() {
      this.timeOut = setTimeout(() => {
        this.loadingEl.hide(); // 關閉 loading
        this.$swal({
          text: "很抱歉，伺服器連線逾時...",
          icon: "error",
          timer: 1500,
          showConfirmButton: false,
        });
        clearTimeout(this.timeOut);
      }, 60 * 1000);
      // 串 API 延遲 1 分鐘 後處理
    },
    interRunner() {
      this.sec = 30; //改 30s ping 一次
      this.pingIpCommand();
    },
    pingIpCommand() {
      let inter = null;
      inter = setInterval(() => {
        clearInterval(inter);
        this.interRunner();
        this.ping();
      }, this.sec * 1000);
    },
    ping() {
      if (window.IpExecute !== undefined) {
        let str = "";
        str = window.IpExecute.pingIpCommand();
        if (str != "") {
          this.$eventBus.$emit("internetStatus", str);
        }
      }
    },
    extraTime() {
      this.reInterSec += 60; // 每次增加 60s
    },
    checkReservedApp(email) {
      // timeout 故重複串接預約 API
      let times = 1;
      this.reInterval = setInterval(() => {
        // console.log("Do re check! Check times", times);
        this.$store.dispatch("class/courseList", `${email}`); // 課程資料
        if (times === 10) {
          // 10 次後則停止串接
          // console.log("Stop re check reserve. Check times", times);
          this.loadClose();
          clearInterval(this.reInterval);
        } else {
          times++;
        }
      }, this.reInterSec * 1000);
    },
    rightCickBack() {
      if (!this.disabledList.includes(this.$route.name)) this.$router.go(-1);
    },
    refreshPage() {
      location.reload();
    },
    unAuth() {
      this.$swal({
        text: `帳號已從另一個裝置登入`,
        icon: "error",
        timer: 1500,
        allowOutsideClick: false,
        showConfirmButton: false,
      });
    },
  },
  created() {
    window["rightCickBack"] = this.rightCickBack;
    window["replyMessage"] = this.replyMessage;
    window["refreshPage"] = this.refreshPage;
    this.$eventBus.$on("loading", (isDelay) => {
      this.loading(isDelay);
    });
    this.$eventBus.$on("loadClose", () => {
      this.loadClose();
    });
    this.$eventBus.$on("checkReservedApp", (payload) => {
      if (payload.stop) {
        // console.log("Stop Re Check Reserve.");
        clearInterval(this.reInterval);
      } else if (!payload.stop) {
        // 重串
        // console.log("Re Check Reserve.");
        this.checkReservedApp(payload.email);
      }
    });
  },
  mounted() {
    // this.getMsg(); //* 3 秒需觀察是否有負擔?
    // this.pingIpCommand();
  },
  beforeDestroy() {
    this.$eventBus.$off("checkReservedApp");
  },
};
</script>