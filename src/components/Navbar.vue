<template>
  <v-container id="navBar" fluid v-if="show">
    <v-app-bar app color="orange">
      <v-toolbar color="orange" flat dark>
        <!-- <router-link
          to="/classlist"
          class="display-1 font-weight-black"
          style="text-decoration: none; color: white"
        >
         <v-img src="../assets/logo.png" height="30%" width="30%"></v-img>
          <v-img src="../assets/img/logo.png"></v-img>
       </router-link>
         -->
        <v-spacer></v-spacer>
        <v-btn text rounded @click="volumeControl">
          <v-icon left dark> mdi-music-note-bluetooth </v-icon>
          音量調整
        </v-btn>
        <v-btn text rounded v-for="item in menuItems" :key="item.title" :to="item.path">
          <v-icon left dark>{{ item.icon }}</v-icon>
          {{ item.title }}
        </v-btn>
        <div v-if="username">
          <v-avatar class="ml-2 border" size="45">
            <v-icon>mdi-account-circle</v-icon>
          </v-avatar>
          <!-- material-design-icon font use, modify src/plugins/vuetify.js setting update: 2021/9/3 -->
          {{ username }}
          <v-btn rounded text small @click="signout()"><v-icon left>lock</v-icon>登出</v-btn>
        </div>
        <div v-else>
          noLogin
          <v-btn rounded text small to="/user/login"><v-icon left>lock_open</v-icon>登入</v-btn>
        </div>
      </v-toolbar>
    </v-app-bar>

    <!-- rwd left side menu -->
    <v-navigation-drawer class="d-xl-none d-flex" v-model="sideBar" app temporary>
      <v-card color="orange" flat tile>
        <v-list>
          <v-list-item dark>
            <v-list-item-content>
              <v-list-item-title>
                <div v-if="username">
                  <v-avatar class="ml-2 border" size="45">
                    <v-icon>mdi-account-circle</v-icon>
                  </v-avatar>
                  <!-- material-design-icon font use, modify src/plugins/vuetify.js setting update: 2021/9/3 -->
                  {{ username.substring(0, 4) + "..." }}
                  <v-btn rounded text small @click="signout()"><v-icon left>lock</v-icon>登出</v-btn>
                </div>
                <div v-else>
                  noLogin
                  <v-btn rounded text small to="/user/login">
                    <v-icon left>lock_open</v-icon>登入
                  </v-btn>
                </div>
              </v-list-item-title>
            </v-list-item-content>
          </v-list-item>
        </v-list>
      </v-card>
      <v-list dense nav>
        <v-list-item color="orange" v-for="item in menuItems" :key="item.title" :to="item.path" link>
          <v-list-item-icon>
            <v-icon>{{ item.icon }}</v-icon>
          </v-list-item-icon>

          <v-list-item-content>
            <v-list-item-title>{{ item.title }}</v-list-item-title>
          </v-list-item-content>
        </v-list-item>
        <v-list-item link @click="volumeControl">
          <v-list-item-icon>
            <v-icon>mdi-volume-high</v-icon>
          </v-list-item-icon>
          <v-list-item-content>
            <v-list-item-title> 音量調整 </v-list-item-title>
          </v-list-item-content>
        </v-list-item>
        <v-list-item link @click="seekBluetooth">
          <v-list-item-icon>
            <v-icon>mdi-music-note-bluetooth</v-icon>
          </v-list-item-icon>
          <v-list-item-content>
            <v-list-item-title> 藍牙配對 </v-list-item-title>
          </v-list-item-content>
        </v-list-item>
        <v-list-item class="mt-3">
          <v-list-item-title>
            <div class="red--text">配對藍牙裝置前請注意:</div>
            <div class="red--text">1.請先解除原設備之配對。</div>
            <div class="red--text">2.藍牙裝置確定已進入配對模式。</div>
          </v-list-item-title>
        </v-list-item>
      </v-list>
    </v-navigation-drawer>

    <!-- rwd top navbar header -->
    <div class="d-xl-none d-flex">
      <v-app-bar app color="orange">
        <v-row>
          <v-col cols="12" lg="12">
            <v-card color="orange" flat>
              <v-toolbar color="orange" flat dark>
                <v-app-bar-nav-icon @click="sideBar = !sideBar">
                </v-app-bar-nav-icon>
                <v-spacer></v-spacer>

                <!--  <router-link to="/">
                  <v-img src="../assets/img/logo.png"></v-img>
                  </router-link>-->
                <button outlined v-if="isReload" @click="reloadPage">
                  <v-icon>mdi-refresh</v-icon>
                  網路狀態不穩，請重整頁面
                </button>
              </v-toolbar>
            </v-card>
          </v-col>
        </v-row>
      </v-app-bar>
    </div>

    <!-- <v-dialog v-model="goBackDialog" max-width="290">
      <v-card>
        <v-card-title class="justify-end pt-1 pr-1">
          <v-btn
            color="red"
            text
            fab
            small
            @click="goBackDialog = !goBackDialog"
          >
            <i class="mdi mdi-close red--text" style="font-size: 2em"></i>
          </v-btn>
        </v-card-title>
        <v-card-text>
          <div class="text-h5 text-center">要返回上一頁嗎?</div>
        </v-card-text>
        <v-card-actions class="justify-center">
          <v-btn color="green darken-1" class="white--text" @click="goBack">
            確定
          </v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog> -->
  </v-container>
</template>

<script>
import { mapActions, mapGetters } from "vuex";
import { Cookie, DateFormat } from "../composition_api";

export default {
  data: () => ({
    goBackDialog: false,
    menuItems: [
      { title: "我的課程", path: "/classlist", icon: "mdi-book" },
      { title: "看課專區", path: "/user", icon: "mdi-home" },
    ],
    backTopShow: false,
    sideBar: false,
    loginItem: JSON.parse(sessionStorage.getItem("user")),
    username: null,
    branch: null,
    email: null,
    timeRunner: false,
    randomCheckTimer: null,
    show: false,
    isReload: false,
    hasWaterMark: true,
    isChecked: true,
    isDeduct: true,
    autoPlay: false,
    settingData: {},
    stb_ip: null,
    static_ip: null,
    stb_mac: null,
    fullPage: true,
    loadingEl: null,
    statInterv: null,
    authTimer: null,
  }),
  computed: {
    ...mapGetters({
      getTokenValidation: "user/getTokenValidation",
    }),
  },
  watch: {
    getTokenValidation(data) {
      this.handleAuth(data);
    },
  },
  methods: {
    ...mapActions({
      logout: "login/logout",
    }),
    init() {
      window.backDialog = this.backDialog;
      this.settingData = JSON.parse(Cookie.readCookie("setting") || null);

      this.static_ip = this.settingData?.static_ip;

      if (this.loginItem) {
        this.username = this.loginItem.name;
        this.show = sessionStorage.getItem("navShow");
        this.statistics();
        this.setStatisticsInterval();
      }
    },
    loginData(username) {
      // 父組件傳入登入事件
      this.loginState(username);
    },
    loginState(username = null) {
      //修正登入後頁面被刷新才能拿到 sessionStorage 之問題
      if (username) {
        this.username = username;
        this.show = true;
        sessionStorage.setItem("navShow", this.show);
        this.setStatisticsInterval();
        this.closeLoading();
        this.$router.push({ name: "ClassList" });
        this.autoCheckLeftTime(); // 登入後、頁面重整檢查時段
        this.authValidation();
      }
    },
    autoCheckLeftTime() {
      // 檢查時段剩餘時間 Ex: 9時10分 ~ 10時10分 一小時一個時段
      let mins = DateFormat.timeFormat(new Date(), "i");
      let secs = DateFormat.timeFormat(new Date(), "s");

      this.hasWaterMark = false;
      this.isChecked = false;

      if (70 - mins <= 20) {
        // 目前 XX 時 50 分 距離下個時段剩 20 分
        mins = 70 - mins;
        this.hasWaterMark = true;
        this.isChecked = true;
      } else if (10 - mins > 0) {
        // 目前距離下個時段 XX 時 10 分剩餘時間
        mins = 10 - mins;
        this.hasWaterMark = true;
        this.isChecked = true;
      } else {
        mins = 50 - mins; // 超過  XX 時 10 分，給 <= 50 分鐘不需檢查、浮水印
      }

      //* 測試
      // this.isChecked = true;
      // this.hasWaterMark = true;
      // mins = 0;
      // secs = 50;

      this.sandglass(mins, secs);
    },
    sandglass(mins, secs) {
      // 倒數用
      secs = 60 - secs;

      this.timeRunner = setInterval(() => {
        // 時間補0
        let minZero = 0;
        let secZero = 0;

        if (mins > 0) {
          if (secs === 0) {
            // 過了 1 分鐘
            secs = 60;
            mins--;
          }
        }

        if (secs > 0) {
          secs--;
        }

        if (mins < 10) minZero = 0;
        else minZero = "";
        if (secs < 10) secZero = 0;
        else secZero = "";

        let time = `此時段尚有${minZero}${mins}:${secZero}${secs}`;

        // console.log(`${minZero}${mins}:${secZero}${secs}`);

        if (this.hasWaterMark) this.$eventBus.$emit("leftTime", time); // 傳遞浮水印

        if (mins === 0 && secs === 0) {
          clearInterval(this.timeRunner);
          this.timeRunner = false;
          this.$eventBus.$emit("leftTime", null);
          //若需檢查則補幾分鐘再檢查預約
          if (this.isChecked) this.randomCheck();
          else this.autoCheckLeftTime();
          time = null;
        }
      }, 1000);
    },
    randomCheck() {
      // 10~15 分鐘任一時間點後再檢查
      let randMins = Math.floor(Math.random() * 5) + 10;
      let secs = 60;

      // randMins = 0; //* 測試
      // secs = 5; //* 測試

      this.randomCheckTimer = setInterval(() => {
        if (randMins > 0) {
          if (secs === 0) {
            // 過了 1 分鐘
            secs = 60;
            randMins--;
          }
        }
        if (secs > 0) {
          secs--;
        }

        if (randMins === 0 && secs === 0) {
          this.$eventBus.$emit("checkReserved");
          clearInterval(this.randomCheckTimer);
          this.autoCheckLeftTime(); // 重設計時器
        }
      }, 1000);
    },
    signout(isHome = false) {
      this.logout(isHome);
      this.centerLogout();
      this.clearAuth();
      if (process.env.NODE_ENV !== 'development')
        window.FgServiceHandler.stopFgService();
      clearTimeout(this.authTimer);
      this.sideBar = false;
    },
    centerLogout() {
      // 通知中控已登出
      const payload = {
        FK_member: this.email,
        FK_classroom: null,
        session_id: null,
        ip: this.static_ip,
        mac: null,
        note: "offline",
        student_name: this.username,
        avatar_url: null,
        barcode: null,
        school: null,
        student_year: null,
        student_category: null,
        student_subject: null,
        student_class: null,
        reservation_time: null,
        points: null,
        is_cross_reservation: null,
        is_paid: null,
        is_applied_textbook: null,
      };
      this.$store.dispatch("login/centerLogOut", payload);
    },
    authValidation(isloop = true) {
      this.loginItem = JSON.parse(sessionStorage.getItem("user")); // 重新取值
      const email = this.loginItem?.email;
      const trialAccount = JSON.parse(this.loginItem?.trialAccount) || false;

      if (trialAccount) {
        // 試聽帳號不需要後踢前
        return false;
      }

      const token = sessionStorage.getItem("token");
      const payload = {
        syntax: "validate",
        std_id: email,
        ts: token,
      };
      // 1 分鐘檢查一次
      if (isloop) {
        this.authTimer = setTimeout(() => {
          this.$store.dispatch("user/tokenValidation", payload);
        }, 60 * 1000);
      } else {
        clearTimeout(this.authTimer); // 先取消已設定的計時器
        this.$store.dispatch("user/tokenValidation", payload);
      }
    },
    handleAuth(data) {
      if (data.data !== "Y" && data.data !== "") {
        this.unAuthorizedLogout();
      } else {
        this.authValidation();
      }
    },
    unAuthorizedLogout() {
      // 登入無效
      this.$emit("auth", false);
      this.clearAuth();
    },
    clearAuth() {
      // this.logout();
      this.username = null;
      this.show = false;
      sessionStorage.clear();
      clearInterval(this.timeRunner);
      clearInterval(this.randomCheckTimer);
      clearInterval(this.statInterv);
      clearTimeout(this.authTimer);
      if (this.$route.name !== "Home") this.$router.push({ path: "/" });
    },
    volumeControl() {
      if (window.VolumeHandler !== undefined) {
        window.VolumeHandler.volumeControl(false);
      }
    },
    rightClick() {
      // android 左鍵或右鍵長按一秒會觸發此功能
      window.oncontextmenu = function () {
        this.backDialog();
      };
    },
    backDialog() {
      if (!this.disabledList.includes(this.$route.name))
        this.goBackDialog = true;
    },
    statistics() {
      this.loginItem = JSON.parse(sessionStorage.getItem("user")); // 重新取值
      this.branch = this.loginItem.branch;
      this.email = this.loginItem.email;

      const payload = {
        syntax: "update",
        student_id: this.email,
        student_name: this.username,
        branch: this.branch,
        entrance: 1,
        login_time:
          DateFormat.localDate(new Date(), true) +
          " " +
          DateFormat.timeFormat(new Date(), "h:i:s"),
      };
      this.$store.dispatch("login/loginStatistics", payload);
    },
    setStatisticsInterval() {
      // console.log("設定統計倒數!");
      this.statInterv = setInterval(() => {
        this.statistics();
      }, 30 * 60 * 1000);
    },
    seekBluetooth() {
      if (window.BluetoothHandler !== undefined) {
        this.BluetoothHandler = window.BluetoothHandler;
        this.BluetoothHandler.unpairDevice(); // 清除上次配對
      }
      if (window.SettingsCall !== undefined) {
        window.SettingsCall.settings("bluetooth");
      }
    },
    reloadPage() {
      // 重整頁面
      this.isReload = false;

      if (window.ReloadApp !== undefined) {
        window.ReloadApp.refresh();
      }
    },
    showReload() {
      // 網路異常顯示重整按鈕
      this.isReload = true;
    },
    loading() {
      this.$eventBus.$emit("loading"); // 發出 loading 需求
    },
    closeLoading() {
      this.$eventBus.$emit("loadClose"); // 發出關閉 loading
    },
  },
  created() {
    window["showReload"] = this.showReload;
  },
  mounted() {
    this.init();
  },
};
</script>

<style lang="scss" scoped>
.borderLeft {
  border-radius: 50px 0px 50px 0px !important;
}

.borderRight {
  border-radius: 0px 50px 0px 50px !important;
}

.borderSide {
  border-radius: 0px 50px 50px 0px !important;
}

.borderMiniCart {
  border-radius: 50px 0px 0px 50px !important;
}

.borderAll {
  border-radius: 50px 50px 50px 50px !important;
}

.borderBottom {
  border-radius: 0px 0px 50px 50px !important;
}

.border {
  border: 2px solid white !important;
}
</style>
