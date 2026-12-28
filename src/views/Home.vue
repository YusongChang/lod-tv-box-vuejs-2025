<template>
  <div id="wrapper">
    <!-- js 時間，未來須抓到 android ntp 時間 -->
    <div id="dateTime">
      <v-row>
        <v-col cols="3" class="d-flex justify-start align-center">
          <div class="mr-2">{{ dateTime }}</div>
          <v-btn id="app-reload-btn" dark color="#ffff" icon @click="reloadApp">
          </v-btn>
        </v-col>
      </v-row>
    </div>
    <img src="../assets/img/enterBtn_unhover.png" alt="" id="enter-btn" @click="showLogin" />
    <img src="../assets/img/ai_exam_btn.png" alt="資策會公務 AI能力認證" id="ai-exam-btn" class="link-img-btn"
      @click="openWebView" />

    <v-btn id="volume-btn" class="trans-background" fab small @click="mediaSetting">
    </v-btn>

    <v-btn id="setting-btn" class="trans-background" fab small @click="showSetting">
    </v-btn>

    <span id="apk-ver" class="white--text">APP 版本: {{ appVersion }}</span>

    <div id="web-link-block">
      <v-btn @click="openApp('course116')" id="course-116-btn" class="px-0" small></v-btn>
    </div>

    <v-banner stage-line class="stab-infor text-center white--text text-h6">
      <span class="mr-2">IP: {{ static_ip_str }}</span>
    </v-banner>

    <v-dialog v-model="dialog" persistent max-width="600">
      <v-card>
        <v-toolbar color="warning" dark>
          <v-btn dark small color="secondary" @click="reloadApp">
            重整鍵盤
          </v-btn>
          <v-toolbar-title class="ml-auto mr-auto">
            <v-icon> mdi-account </v-icon>
            115 學員登入
          </v-toolbar-title>
          <v-btn icon dark @click="dialog = false">
            <v-icon>mdi-close</v-icon>
          </v-btn>
        </v-toolbar>
        <v-card-title></v-card-title>
        <v-card-text>
          <v-text-field v-model="email" :rules="[rules.required]" label="Account帳號" prepend-inner-icon="person" filled
            rounded color="success" type="text" autofocus />
          <v-text-field :rules="[rules.required]" v-model="password" label="Password密碼" prepend-inner-icon="lock" filled
            rounded color="success" type="password" />
        </v-card-text>
        <v-card-actions>
          <v-spacer></v-spacer>
          <v-btn depressed dark color="warning" @click="login()"> 登入 </v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>

    <v-dialog v-model="setting" persistent max-width="600">
      <v-card>
        <v-toolbar color="#46b8b6" dark class="mb-3">
          <v-btn small dark color="secondary" @click="reloadApp">
            重整鍵盤
          </v-btn>
          <v-toolbar-title class="ml-auto mr-auto"> 輸入密碼 </v-toolbar-title>
          <v-btn icon dark @click="setting = false">
            <v-icon>mdi-close</v-icon>
          </v-btn>
        </v-toolbar>
        <v-card-text>
          <v-text-field :rules="[rules.required]" v-model="settingPwd" label="Password密碼" prepend-inner-icon="lock"
            filled rounded color="success" type="password" autofocus />
        </v-card-text>
        <v-card-actions class="justify-center">
          <v-btn depressed dark color="#46b8b6" @click="confirm"> 確認 </v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>

    <v-dialog v-model="settingPanel" fullscreen persistent max-width="600">
      <v-card>
        <v-toolbar color="#46b8b6" dark class="mb-3">
          <v-toolbar-title class="ml-auto mr-auto">
            <v-icon> mdi-cog-outline </v-icon>
            設定
          </v-toolbar-title>
          <v-btn icon dark @click="closeSettings">
            <v-icon>mdi-close</v-icon>
          </v-btn>
        </v-toolbar>
        <v-card-subtitle class="font-weight-bold black--text">
          MAC: {{ stb_mac }}
        </v-card-subtitle>
        <v-card-subtitle class="font-weight-bold black--text">
          Public IP: {{ stb_ip }}
        </v-card-subtitle>
        <v-card-subtitle class="font-weight-bold black--text">
          <span class="mr-2">本機 IP: {{ static_ip }}</span>
        </v-card-subtitle>
        <v-card-subtitle v-if="isReloadBtn" class="font-weight-bold black--text">
          <v-row>
            <v-col cols="12" xl="3" lg="12" md="12" sm="12">
              <v-alert dense outlined border="left" type="warning" class="text-center">
                網路設置已變更請刷新頁面
                <v-icon id="settings-reload-btn" color="success" @click="refreshApp">
                  mdi-refresh
                </v-icon>
              </v-alert>
            </v-col>
          </v-row>
        </v-card-subtitle>
        <v-card-subtitle class="d-flex justify-center">
          <v-card color="#46b8b6" max-width="344" class="mr-8 setting-panel-btn" link @click="ethernetSettings">
            <v-list-item three-line>
              <v-list-item-content>
                <v-list-item-title class="text-h5 mb-1">
                  網路設定
                </v-list-item-title>
              </v-list-item-content>
            </v-list-item>
          </v-card>
          <v-card color="#46b8b6" max-width="344" class="mr-8 setting-panel-btn" link @click="openWifiSettings">
            <v-list-item three-line>
              <v-list-item-content>
                <v-list-item-title class="text-h5 mb-1">
                  Wi-Fi 設定
                </v-list-item-title>
              </v-list-item-content>
            </v-list-item>
          </v-card>
          <v-card color="#46b8b6" max-width="344" class="mr-8 setting-panel-btn" link @click="screenSettings">
            <v-list-item three-line>
              <v-list-item-content>
                <v-list-item-title class="text-h5 mb-1">
                  螢幕縮放
                </v-list-item-title>
              </v-list-item-content>
            </v-list-item>
          </v-card>
          <v-card color="#46b8b6" max-width="344" class="mr-8 setting-panel-btn" link @click="resolutionSettings">
            <v-list-item three-line>
              <v-list-item-content>
                <v-list-item-title class="text-h5 mb-1">
                  螢幕解析
                </v-list-item-title>
              </v-list-item-content>
            </v-list-item>
          </v-card>
          <v-card color="#46b8b6" max-width="344" class="mr-8 setting-panel-btn" link @click="generalSettings">
            <v-list-item three-line>
              <v-list-item-content>
                <v-list-item-title class="text-h5 mb-1">
                  一般設定
                </v-list-item-title>
              </v-list-item-content>
            </v-list-item>
          </v-card>
          <v-card color="#46b8b6" max-width="344" class="mr-8 setting-panel-btn" link @click="mainSettings">
            <v-list-item three-line>
              <v-list-item-content>
                <v-list-item-title class="text-h5 mb-1">
                  系統設定
                </v-list-item-title>
              </v-list-item-content>
            </v-list-item>
          </v-card>
          <v-card color="#46b8b6" max-width="344" class="mr-8 setting-panel-btn" link @click="checkUpdate">
            <v-list-item three-line>
              <v-list-item-content>
                <v-list-item-title class="text-h5 mb-1">
                  APK 更新
                </v-list-item-title>
              </v-list-item-content>
            </v-list-item>
          </v-card>
        </v-card-subtitle>
        <v-card-subtitle class="d-flex justify-center">
          <v-card color="#46b8b6" max-width="344" class="mr-8 setting-panel-btn" link @click="downloadTest('115')">
            <v-list-item three-line>
              <v-list-item-content>
                <v-list-item-title class="text-h5 mb-1">
                  115 測試版 APK
                </v-list-item-title>
              </v-list-item-content>
            </v-list-item>
          </v-card>
          <v-card color="#46b8b6" max-width="344" class="mr-8 setting-panel-btn" link @click="downloadTest('modern')">
            <v-list-item three-line>
              <v-list-item-content>
                <v-list-item-title class="text-h5 mb-1">
                  116 測試版 APK
                </v-list-item-title>
              </v-list-item-content>
            </v-list-item>
          </v-card>
        </v-card-subtitle>
        <v-card-subtitle class="my-12 font-weight-bold black--text text-center">
          APK ver: {{ appVersion }}
        </v-card-subtitle>
        <v-card-subtitle class="my-12 font-weight-bold">
          <div id="web-link-block-setting" style="left: 0">
            <v-row>
              <v-col cols="12" class="text-center">
                <v-btn color="orange" dark title="超級函授" class="text-h6 mr-2" x-large
                  @click="download('com.cek.superboxapp')">
                  <span>超級函授</span>
                </v-btn>
              </v-col>
            </v-row>
            <v-row class="align-center">
              <v-col cols="2" class="text-left">
                <v-btn @click="linkUrl('youtube')" id="youtub-link" class="" normal />
              </v-col>
            </v-row>
          </div>
        </v-card-subtitle>
      </v-card>
    </v-dialog>

    <!-- rwd left side menu -->
    <v-navigation-drawer class="d-lg-flex" v-model="sideBar" app temporary>
      <v-list dense nav>
        <v-list-item color="orange" link @click="volumeControl">
          <v-list-item-icon>
            <v-icon>mdi-volume-high</v-icon>
          </v-list-item-icon>
          <v-list-item-content>
            <v-list-item-title class="">音量調整</v-list-item-title>
          </v-list-item-content>
        </v-list-item>
        <v-list-item color="orange" link @click="bluetoothOnOff">
          <v-list-item-icon>
            <v-icon> {{ bluetoothIcon }} </v-icon>
          </v-list-item-icon>
          <v-list-item-content>
            <v-list-item-title class="">
              {{ buletoothStatus }}
            </v-list-item-title>
          </v-list-item-content>
        </v-list-item>
        <v-list-item color="orange" link @click="seekBluetooth" v-if="disBluetooth">
          <v-list-item-icon>
            <v-icon>mdi-bluetooth-settings</v-icon>
          </v-list-item-icon>
          <v-list-item-content>
            <v-list-item-title class=""> 藍牙配對 </v-list-item-title>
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
  </div>
</template>

<script>
import { mapGetters } from "vuex";
import { Cookie, DateFormat, handleStatus } from "../composition_api";
export default {
  data: () => ({
    appVersion: "",
    dateTime: null,
    tabs: 0,
    netChecked: "dhcp",
    dialog: false,
    settingPwd: "",
    setting: false,
    settingPanel: false,
    school: "-",
    stb_ip: null, // external ip
    stb_mac: "", //* 80-C1-6E-F3-E7-6A 測試用
    static_ip: "192.168.10.",
    pingInterv: null,
    static_ip_str: "",
    photo: "",
    courseDep: "",
    courseYear: "",
    testCategory: "",
    class: "",
    course: "",
    pointsText: "",
    reservationTime: "",
    isCrossReservation: "",
    isPaid: "",
    isAppliedBook: "",
    studentId: "0",
    createXmlCount: 0,
    subnet_mask: "",
    gateway: "",
    main_dns: "",
    sec_dns: "",
    email: "", //* B180809170 is dead ， J105401560/00000、Z12148313/0000 sign in temp use and
    password: "",
    username: "",
    token: "",
    rules: {
      required: (value) => !!value || "欄位必填.",
      MacRequired: (value) => !!value || "無法辨認 MAC address",
      counter: (value) => value.length >= 5 || "須至少 5 碼",
      email: (value) => {
        const pattern =
          /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
        return pattern.test(value) || "e-mail 格式錯誤.";
      },
    },
    openSettingPanel: false,
    settingData: null,
    sideBar: false,
    volume: 0,
    VolumeHandler: null,
    disBluetooth: false,
    BluetoothHandler: null,
    bluetoothOn: null,
    bluetoothIcon: "",
    buletoothStatus: "",
    isReloadBtn: false,
    schoolCode: "",
    trialAccount: false, // 是否為試聽帳號
    isTestAccount: false, // 是否為測試帳號
  }),
  computed: {
    ...mapGetters({
      getLoginAuth: "login/getLoginAuth",
      getValidated: "user/getValidated",
      getCourseList: "class/getCourseList",
      getCourseEpisode: "class/getCourseEpisode",
      getCourseSubject: "class/getCourseSubject",
      getReserveCross: "user/getReserveCross",
      getReserveDetail: "user/getReserveDetail",
      getReserveDetailXML: "user/getReserveDetailXML",
      getPoint: "user/getPoint",
      getStudentPhoto: "user/getStudentPhoto",
      getInforLogin: "login/getInforLogin",
      getInforBranch: "login/getInforBranch",
      getBranchCodeRetval: "login/getBranchCodeRetval",
      getSchoolCode: "login/getSchoolCode",
    }),
  },
  watch: {
    getLoginAuth: {
      handler: function (data) {
        // console.log("Watch getter: ", JSON.stringify(data));
        this.handleLogin(data);
      },
      deep: true,
    },
    getValidated(data) {
      this.validated(data);
    },
    getCourseList(data) {
      this.handleReserved(data.Courses);
    },
    getCourseEpisode(data) {
      this.handleCode(data);
    },
    getCourseSubject(data) {
      this.handletList(data);
    },
    getReserveCross(data) {
      this.handleReserveCross(data);
    },
    getReserveDetail(data) {
      this.handleReserveDetail(data);
    },
    getReserveDetailXML(data) {
      this.handleReserveDetailXML(data);
    },
    getPoint(data) {
      this.handlePoint(data);
    },
    getInforLogin(data) {
      this.handleInfor(data);
    },
    getInforBranch(data) {
      this.handleBranch(data);
    },
    getStudentPhoto(data) {
      this.handleStudPhoto(data);
    },
    tabs: function () {
      this.selectNetSet();
    },
    getBranchCodeRetval(data) {
      this.handleCodeRetval(data);
    },
    getSchoolCode(data) {
      this.handleDepCode(data);
    },
    getLoginStatistics(data) {
      this.handleStatistics(data);
    },
  },
  methods: {
    init() {
      this.openSettingPanel = sessionStorage.getItem("openSettings")
        ? true
        : false;
      if (this.openSettingPanel) this.showSettingPanel();
    },
    clock() {
      let today = new Date();
      let Localdate = DateFormat.localDate(today, true);
      this.dateTime = Localdate + " " + DateFormat.timeFormat(today, "h:i:s");
      setTimeout(this.clock, 500);
    },
    getAppVersion() {
      if (window.AppUpdate !== undefined) {
        this.appVersion = window.AppUpdate.getLocalVersion();
      }
    },
    selectNetSet() {
      if (this.tabs === 0) {
        this.netChecked = "dhcp";
      } else {
        this.netChecked = "static";
      }
    },
    getMacAddress() {
      // 網卡 MAC -- 載入 APP 抓取
      if (window.MacAddress !== undefined) {
        let mac = window.MacAddress.getMacAddress();
        mac = mac.replace(/:/g, "-"); //In older browser
        this.stb_mac = mac;
        if (this.stb_mac) {
          this.getIPAddress();
        }
      } else {
        this.loginFailed("無法取得乙太網路實體位址");
      }
    },
    getExternalIP(ip) {
      // 對外 IP -- 載入 APP 抓取
      this.stb_ip = ip;
      this.save(); // 儲存 IP 資料
    },
    getIPAddress() {
      //機上盒區網 IP
      if (window.IPAddress !== undefined) {
        this.static_ip = window.IPAddress.getIPAddress(true);
        this.static_ip_str = this.static_ip;
      }

      if (this.static_ip === "無法取得" ||
        this.static_ip === "" ||
        this.static_ip === null ||
        this.static_ip === undefined) {
        this.isReloadBtn = true;
      } else {
        let ips = [];
        ips.push(this.static_ip);
        const payload = {
          info: false,
          ips: ips
        }
        const jsData = JSON.stringify(payload)
        // 啟動 service 僅傳訊用
        window.FgServiceHandler.startFgService(jsData);

        this.isReloadBtn = false;
      }
    },
    getNetmask() {
      if (window.IPAddress !== undefined) {
        this.subnet_mask = window.IPAddress.getNetmask();
      }
    },
    getGateway() {
      //機上盒 Gateway
      if (window.IPAddress !== undefined) {
        this.gateway = window.IPAddress.getGateway();
      }
    },
    getMainDNS() {
      //機上盒 Main DNS
      if (window.IPAddress !== undefined) {
        this.main_dns = window.IPAddress.getMainDNS();
      }
    },
    getSecDNS() {
      //機上盒 Secondary DNS
      if (window.IPAddress !== undefined) {
        this.sec_dns = window.IPAddress.getSecDNS();
      }
    },
    mediaSetting() {
      // 媒體設定
      this.sideBar = !this.sideBar;
    },
    volumeHandler() {
      if (window.VolumeHandler !== undefined) {
        this.VolumeHandler = window.VolumeHandler;
        this.VolumeHandler.resetVolume();
      }
    },
    volumeControl() {
      this.VolumeHandler.volumeControl(false);
    },
    getVolume() {
      //* 取得系統媒體音量
      this.volume = this.VolumeHandler.getVolume();
    },
    bluetoothHandler() {
      if (window.BluetoothHandler !== undefined) {
        this.BluetoothHandler = window.BluetoothHandler;
        this.BluetoothHandler.unpairDevice(); // 清除上次配對
        this.bluetoothOn = "true" === this.BluetoothHandler.getOnOff(); // 藍牙開關狀態
        this.disBluetooth = this.bluetoothOn; // 藍牙關閉時暫停使用
        this.buletoothState();
      }
    },
    bluetoothOnOff() {
      this.loading();
      this.BluetoothHandler.onOff(); //調用 Android
    },
    bluetoothOnOffReceiver(onOff) {
      // 接收藍牙開關狀態回傳
      this.bluetoothOn = "true" === onOff; // 藍牙開關狀態
      this.buletoothState();
      this.disBluetooth = this.bluetoothOn; // 解除
      this.closeLoading(); // 發出關閉 loading
    },
    buletoothState() {
      this.buletoothStatus = this.bluetoothOn ? "關閉藍牙" : "開啟藍牙";
      this.bluetoothIcon = this.bluetoothOn
        ? "mdi-bluetooth"
        : "mdi-bluetooth-off";
    },
    seekBluetooth() {
      if (window.SettingsCall !== undefined) {
        window.SettingsCall.settings("bluetooth");
      }
    },
    checkUpdate() {
      if (window.AppUpdate !== undefined) {
        window.AppUpdate.CheckUpdate(true);
      }
    },
    downloadTest(academicYear) {
      if (window.AppDownloadTest !== undefined) {
        window.AppDownloadTest.download(academicYear);
      }
    },
    windowFunction(funcArr) {
      // 將函式註冊至 window 類別中供 android 調用
      if (Array.isArray(funcArr)) {
        funcArr.forEach((func) => {
          window[func.name] = func.func;
        });
      } else {
        console.log("Window function added error, none Array expected.");
      }
    },
    showSetting() {
      this.setting = true;
    },
    showSettingPanel() {
      this.settingPanel = true;
    },
    confirm() {
      if (this.settingPwd === "9730") {
        // 6837
        this.setting = false;
        this.settingPanel = true;
        this.settingPwd = null;
        sessionStorage.setItem("openSettings", true);
      } else {
        this.loginFailed("密碼錯誤");
      }
    },
    closeSettings() {
      // android 右鍵可觸發關閉
      this.settingPanel = false;
      sessionStorage.removeItem("openSettings");
      this.save(); // 關閉重新儲存設定
    },
    save() {
      // 儲存設定
      if (this.stb_ip) {
        this.settingData = JSON.stringify({
          stb_ip: this.stb_ip,
          stb_mac: this.stb_mac,
          static_ip: this.static_ip,
        });
        // console.log(this.settingData);
        Cookie.setCookie(this.settingData, "setting");
      }
    },
    showLogin() {
      this.dialog = !this.dialog; //* 正式時開放
    },
    login() {
      if (this.email.length > 10) {
        this.$swal({
          text: `帳號錯誤，請檢查正確性`,
          icon: "error",
          timer: 0,
          allowOutsideClick: false,
          showConfirmButton: true,
        });
        return;
      }

      this.email = this.email.trim();
      this.email = this.email.toUpperCase();
      this.password = this.password.trim();
      this.username = this.email;
      this.loading(); // 發出 loading 需求

      if (this.email && this.password) {

        if (this.email === 'J105401560') {
          // 判斷是否為測試帳號
          this.isTestAccount = true;
        }

        if (this.email.indexOf("$") === -1) {
          // 非試聽帳號
          let xmls =
            '<soapenv:Envelope xmlns:soapenv="http://schemas.xmlsoap.org/soap/envelope/" xmlns:tem="http://tempuri.org/">' +
            "<soapenv:Header/>" +
            "<soapenv:Body>" +
            "<PMBSTDLOD01.Execute xmlns='CEK'>" +
            "<Studentpid>" +
            this.email +
            "</Studentpid>" +
            "<Studentpwd>" +
            this.password +
            "</Studentpwd>" +
            "</PMBSTDLOD01.Execute>" +
            "</soapenv:Body>" +
            "</soapenv:Envelope>";

          this.$store.dispatch("login/login", xmls);
        } else {
          this.userValidate();
        }
      } else {
        this.loginFailed("有欄位未填寫，請檢查");
      }
    },
    handleLogin(data) {
      // tekom API login -- 智基說不需要那暫時用不到
      let success = false;
      let text = "";
      // tc 提供
      if (data.username === undefined) {
        text = "無此帳號!";
      } else if (data.auth !== "Y") {
        text = "帳密有誤，請檢查!";
      } else {
        if (data.username) {
          success = !success;
          this.username = data.username;
          this.userValidate();
        }
      }

      if (!success) {
        this.loginFailed(text);
      }

      this.closeLoading();
    },
    userValidate() {
      if (process.env.NODE_ENV === 'development') this.stb_ip = "220.134.127.146" // 測試環境

      if (this.stb_ip !== null) {
        console.log("user validating.");
        let xmls = `
      <soapenv:Envelope xmlns:soapenv="http://schemas.xmlsoap.org/soap/envelope/" xmlns:tem="http://tempuri.org/">
      <soapenv:header/>
      <soapenv:Body>
      <PBNSTDData.Execute xmlns="CEK">
      <Studentpid>${this.email}</Studentpid>
      <Depofip>${this.stb_ip}</Depofip>
      </PBNSTDData.Execute>
      </soapenv:Body>
      </soapenv:Envelope>
      `;
        this.$store.dispatch("user/userValidate", xmls);
      } else {
        this.loginFailed("無法連線，請檢查網路!");
      }
    },
    validated(data) {
      if (
        data.Envelope.Body["PBNSTDData.ExecuteResponse"].Studentpwd.__text ===
        this.password
      ) {
        console.log("user validated.");
        this.checkReserved();
      } else {
        // IP 位址未被認證
        this.loginFailed("無訪問權限");
      }
    },
    checkReserved() {
      // 查看是否預約
      this.$store.dispatch("class/courseList", `${this.email}`); // 課程資料
    },
    handleReserved(data) {
      if (
        (data.VldSub !== undefined && data.VldSub === "Y")
        || (this.isTestAccount)
      ) {
        //* Y 有預約 N 沒預約
        //取分校名: N = 沒分校
        this.school = data.Branch;
        this.branchCodeRetval();
        let courses = [];
        console.log("Course Data", JSON.stringify(data))
        if (Array.from(data.Course).length > 1) {
          data.Course.forEach((val) => {
            if (!courses.includes(val.CourseName.split("年")[0])) {
              courses.push(val.CourseName.split("年")[0]);
            }
          });
        } else {
          courses.push(data.Course.CourseName.split("年")[0]);
        }

        sessionStorage.setItem("years", JSON.stringify(courses));
      } else {
        this.loginFailed("您尚未預約本時段");
      }
    },
    branchCodeRetval() {
      // 通知產生分校碼
      let bDate = DateFormat.localDate(new Date(), true);
      let eDate = bDate;
      let xmls = `<soapenv:Envelope xmlns:soapenv="http://schemas.xmlsoap.org/soap/envelope/" xmlns:tem="http://tempuri.org/">
      <soapenv:header/>
      <soapenv:Body>
      <PMBSTDBULT02.Execute xmlns="CEK">
      <Studentpid>${this.email}</Studentpid>
      <Bdate>${bDate}</Bdate>
      <Edate>${eDate}</Edate>
      </PMBSTDBULT02.Execute>
      </soapenv:Body>
      </soapenv:Envelope>
      `;
      this.$store.dispatch("login/branchCodeRetval", xmls);
    },
    handleCodeRetval(data) {
      if (data.retval !== undefined) {
        this.schoolCodeRetval();
      }
    },
    schoolCodeRetval() {
      this.$store.dispatch("login/schoolCode", this.email);
    },
    handleDepCode(data) {
      if (data.Bulletin !== undefined && data.Bulletin.Bultdata !== undefined) {
        if (Array.isArray(data.Bulletin.Bultdata)) {
          this.schoolCode = data.Bulletin.Bultdata[0].BODepCode;
        } else {
          this.schoolCode = data.Bulletin.Bultdata.BODepCode;
        }
      }
      this.reserveCrossDetail(); //* 有錯誤暫時先放行
    },
    reserveCrossDetail() {
      // 學員跨區預約/學員未繳清/申領教材
      let xmls = `<soapenv:Envelope xmlns:soapenv="http://schemas.xmlsoap.org/soap/envelope/" xmlns:tem="http://tempuri.org/">
      <soapenv:header/>
      <soapenv:Body>
      <tem:PMBSTD21.Execute>
      <tem:Studentpid>${this.email}</tem:Studentpid>
      <tem:Depcode>${this.schoolCode}</tem:Depcode>
      </tem:PMBSTD21.Execute>
      </soapenv:Body>
      </soapenv:Envelope>
      `;

      this.$store.dispatch("user/reserveCrossDetail", xmls);
    },
    handleReserveCross(data) {
      let rtncode =
        data.Envelope.Body["PMBSTD21.ExecuteResponse"].Rtncode.__text;
      let noneLocal =
        data.Envelope.Body["PMBSTD21.ExecuteResponse"].Nonelocal.__text;
      let nonePayeall =
        data.Envelope.Body["PMBSTD21.ExecuteResponse"].Nonepayeall.__text;
      let gotBookToday =
        data.Envelope.Body["PMBSTD21.ExecuteResponse"].Gotbooktoday.__text;

      if (rtncode === "Y") {
        // Y 帳號存在
        this.isCrossReservation = noneLocal === "Y" ? true : false;
        this.isPaid = nonePayeall === "Y" ? false : true;
        this.isAppliedBook = gotBookToday === "Y" ? true : false; //
        this.reserveDetail();
      } else if (rtncode === "X") {
        //  X 試聽帳號可直接登入
        this.username = "試聽帳號";
        this.trialAccount = true;
        this.statistics();
        return false;

      } else {
        this.loginFailed("無此帳號");
      }
    },
    reserveDetail() {
      // 學員代碼/教材申領相關/預約時段/考試別相關，產生 XML
      // this.stb_ip = "124.12.151.252"; //* */
      let xmls = `<soapenv:Envelope xmlns:soapenv="http://schemas.xmlsoap.org/soap/envelope/">
      <soapenv:header/>
      <soapenv:Body>
      <PMBSTD22.Execute xmlns="CEK">
      <Studentpid>${this.email}</Studentpid>
      <Depcode>${this.schoolCode}</Depcode>
      </PMBSTD22.Execute>
      </soapenv:Body>
      </soapenv:Envelope>
      `;
      this.$store.dispatch("user/reserveDetail", xmls);
    },
    handleReserveDetail(data) {
      let retval = data.Envelope.Body["PMBSTD22.ExecuteResponse"].retval;

      if (retval !== undefined) {
        this.reserveDetailXML();
      } else {
        this.loginFailed("無法取得智基 API 的 學員代碼,教材領,預約時段,選課內容!");
      }
    },
    reserveDetailXML() {
      // 取 XML
      this.$store.dispatch("user/reserveDetailXML", this.email);
    },
    handleReserveDetailXML(data) {
      if (data.Courses.Course !== undefined) {
        let courses = data.Courses;
        let courseData = courses.Course;

        this.studentId = courses.STUDENTID;
        this.reservationTime =
          courses.STUDENTAB !== "無預約" ? courses.STUDENTAB : "-";

        this.classStore = courseData.Class;
        this.courseStore = courseData.Course;
        this.CategoryStore = courseData.testCategory;

        // console.log(JSON.stringify(courseData));

        if (Array.isArray(courseData.Class)) {
          this.class = courseData.Class.join(",");
          this.course = courseData.Course.join(",");
          this.testCategory = courseData.testCategory.join(",");
          this.courseYear = courseData.CourseYear.join(",");

          for (let i = 0; i < courseData.VDPoint.length; i++) {
            this.pointsText +=
              courseData.testCategory[i] + ":" + courseData.VDPoint[i] + ",";
          }

          this.pointsText = this.pointsText.substring(
            0,
            this.pointsText.length - 1
          );
        } else {
          this.class = courseData.Class;
          this.course = courseData.Course;
          this.testCategory = courseData.testCategory;
          this.courseYear = courseData.CourseYear;
          this.pointsText = courseData.VDPoint;
        }
      }
      if (this.studentId !== "") {
        this.studentPhoto();
      } else {
        this.loginFailed("智基 API 查無學生 ID");
      }
    },
    studentPhoto() {
      let xmls = `<soapenv:Envelope xmlns:soapenv="http://schemas.xmlsoap.org/soap/envelope/">
          <soapenv:header/>
          <soapenv:Body>
          <PBNSTDPIC.Execute xmlns="CEK">
          <Studentid>${this.studentId}</Studentid>
          </PBNSTDPIC.Execute>
          </soapenv:Body>
          </soapenv:Envelope>
          `;
      this.$store.dispatch("user/studentPhoto", xmls);
    },
    handleStudPhoto(data) {
      let url =
        data.Envelope.Body["PBNSTDPIC.ExecuteResponse"].Rtnurl.toString(); // .__text 也可
      if (url !== undefined) {
        this.photo = url;
        this.inforCenter(); // 新中控上線才啟用
        this.statistics();
      } else {
        this.loginFailed("智基 API 查無學生照片")
      }
    },
    inforCenter() {
      // 通知中控學生登入
      let ips = [];
      ips.push(this.static_ip);

      const payload = {
        info: true,
        FK_member: this.email,
        FK_classroom: null,
        session_id: null,
        ips: ips,
        ip: this.static_ip,
        stb_ip: this.stb_ip,
        mac: this.stb_mac,
        note: "online",
        student_name: this.username,
        avatar_url: this.photo,
        barcode: this.studentId,
        school: this.school,
        student_year: this.courseYear,
        student_category: this.testCategory,
        student_subject: this.course,
        student_class: this.class,
        reservation_time: this.reservationTime, //* 若未用到可傳 "-"；改英文字母，智基未提供多個時段預約查詢； 格式: A,B,C,D
        points: this.pointsText, //* 多個考試別格式: "考試別1:20,考試別2:50"
        is_cross_reservation: this.isCrossReservation ? 1 : 0,
        is_paid: this.isPaid ? 1 : 0,
        is_applied_textbook: this.isAppliedBook ? 1 : 0,
        is_test_account: this.isTestAccount, // 是否為測試帳號
      };
      this.$store.dispatch("login/centerInfor", payload);

      const jsData = JSON.stringify(payload);

      if (process.env.NODE_ENV !== 'development') {
        window.FgServiceHandler.stopFgService();
        window.FgServiceHandler.startFgService(jsData);
      }
    },
    statistics() {

      sessionStorage.setItem(
        "user",
        JSON.stringify({
          email: this.email,
          name: this.username,
          pwd: this.password,
          userHid: Number(this.email.substring(1)).toString(16), // 去除首位字母轉16進位
          trialAccount: JSON.stringify(this.trialAccount),
          isTestAccount: JSON.stringify(this.isTestAccount)
        })
      );

      const payload = {
        syntax: "update",
        student_id: this.email,
        student_name: this.username,
        branch: this.school,
        entrance: 1,
        os: "android", // 機上盒填固定值
        browser: "webView", // 機上盒填固定值
        login_time:
          DateFormat.localDate(new Date(), true) +
          " " +
          DateFormat.timeFormat(new Date(), "h:i:s"),
      };
      this.$store.dispatch("login/loginStatistics", payload);
      this.saveToken();
      clearInterval(this.pingInterv);
      this.$emit("pageEvent", { loginData: this.username }); // Login 流程 OK 通知父層轉至課程列表頁
    },
    uuidv4() {
      return ([1e7] + -1e3 + -4e3 + -8e3 + -1e11).replace(/[018]/g, c =>
        (c ^ crypto.getRandomValues(new Uint8Array(1))[0] & 15 >> c / 4).toString(16)
      );
    },
    saveToken() {
      this.token = this.uuidv4();
      sessionStorage.setItem("token", this.token);
      const payload = { syntax: "store", std_id: this.email, ts: this.token };
      this.$store.dispatch("user/tokenSaving", payload);
    },
    loginFailed(text) {
      this.closeLoading();
      handleStatus(400, text);
    },
    openApp(appName) {
      let url = "";
      if (window.LinkUrl !== undefined) {
        switch (appName) {
          case "course116":
            url = "com.android.lodtekom";
            break;
          default:
            break;
        }
        window.LinkUrl.openApp(url);
      } else {
        this.loginFailed("很抱歉無法開啟");
      }
    },
    openWebView() {
      // 開啟外部連結：使用 Android 函式 openWebView，非 APP 環境則開新分頁
      if (window.LinkUrl !== undefined && window.LinkUrl.openWebView) {
        window.LinkUrl.openWebView();
      } else if (window.openWebView !== undefined) {
        if (typeof window.openWebView === "function") {
          window.openWebView();
        } else if (window.openWebView.openWebView) {
          window.openWebView.openWebView();
        }
      } else if (window.LinkUrl !== undefined && window.LinkUrl.open) {
        window.LinkUrl.open("https://exam-ui-sp.iiiedu.org.tw", true);
      } else {
        window.open("https://exam-ui-sp.iiiedu.org.tw", "_blank");
      }
    },
    openLink(url, isWebView = true) {
      // 開啟外部連結：機上盒使用 Android 介面，一般瀏覽器則開新分頁
      if (window.LinkUrl !== undefined) {
        window.LinkUrl.open(url, isWebView);
      } else {
        window.open(url, "_blank");
      }
    },
    linkUrl(url) {
      let isWebView = true;
      if (window.LinkUrl !== undefined) {
        switch (url) {
          case "youtube":
            url = "https://www.youtube.com";
            isWebView = false;
            break;
          default:
            break;
        }
        window.LinkUrl.open(url, isWebView);
      }
    },
    download(apkName) {
      if (window.AppDownloadSuperBox !== undefined) {
        window.AppDownloadSuperBox.download(apkName);
      }
    },
    ethernetSettings() {
      if (window.SettingsCall !== undefined) {
        window.SettingsCall.ethernetSettings();
      }
    },
    screenSettings() {
      if (window.SettingsCall !== undefined) {
        window.SettingsCall.screenSettings();
      }
    },
    resolutionSettings() {
      if (window.SettingsCall !== undefined) {
        window.SettingsCall.resolutionSettings();
      }
    },
    openWifiSettings() {
      if (window.SettingsCall !== undefined) {
        window.SettingsCall.settings("wifi");
      }
    },
    generalSettings() {
      if (window.SettingsCall !== undefined) {
        window.SettingsCall.settings("");
      }
    },
    mainSettings() {
      if (window.SettingsCall !== undefined) {
        window.SettingsCall.settings("main");
      }
    },
    refreshApp() {
      // location.reload();
      if (window.ReloadApp !== undefined) {
        window.ReloadApp.refresh();
      }
    },
    reloadApp() {
      // location.reload();
      if (window.ReloadApp !== undefined) {
        window.ReloadApp.reload();
      }
    },
    showReloadBtn() {
      this.isReloadBtn = true;
    },
    loading() {
      this.$eventBus.$emit("loading"); // 發出 loading 需求
    },
    closeLoading() {
      this.$eventBus.$emit("loadClose"); // 發出關閉 loading
    },
    interRunner() {
      this.sec = 30; // 30s ping 一次
      this.pingIpCommand();
    },
    pingIpCommand() {
      this.pingInterv = setInterval(() => {
        clearInterval(this.pingInterv);
        this.pingInterv = null;
        this.ping();
        this.interRunner();
      }, this.sec * 1000);
    },
    ping() {
      if (window.IpExecute !== undefined) {
        let str = "";
        str = window.IpExecute.pingIpCommand();
        if (str != "") {
          if (str !== "") this.static_ip_str = str;
        }
      }
    },
  },
  created() {
    this.windowFunction([
      { name: "getExternalIP", func: this.getExternalIP },
      { name: "bluetoothOnOffReceiver", func: this.bluetoothOnOffReceiver },
      { name: "getIPAddress", func: this.getIPAddress },
      { name: "closeSettings", func: this.closeSettings },
      { name: "showReloadBtn", func: this.showReloadBtn },
    ]);
    // this.$eventBus.$on("internetStatus", (str) => {
    //   if (str !== "") this.static_ip_str = str;
    // });
  },
  mounted() {
    this.init();
    this.volumeHandler();
    this.bluetoothHandler();
    this.getAppVersion();
    this.getMacAddress();
    this.clock();
    this.pingIpCommand();
  },
};
</script>