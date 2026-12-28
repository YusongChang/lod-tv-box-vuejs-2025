<template>
  <v-container fluid>
    <v-row class="align-center">
      <!-- <v-col cols="12" lg="1"> </v-col> -->
      <v-col cols="12" lg="12">
        <v-card>
          <v-card-subtitle class="display-1">
            <v-row>
              <v-col cols="" class="text-subtitle-1">
                <v-btn @click="goback()" text rounded>
                  <v-icon>mdi-arrow-left</v-icon>
                </v-btn>
                {{ subjectName }}
              </v-col>
              <v-spacer></v-spacer>
              <!-- <v-col cols="8">
                <v-alert color="grey lighten-1" outlined>
                  <div
                    class="grey--text text--darken-2 text-subtitle-1"
                    id="hintText"
                  >
                    課程觀看期限於考試日程表尚未公告前，系統預設時間為 12/31
                    止，待日程表公告後，會自動修正為該考試日期最後一天，敬請學員安心看課。
                  </div>
                </v-alert>
              </v-col> -->
            </v-row>
          </v-card-subtitle>
          <v-card-title>課程單元內容：</v-card-title>
          <v-card-actions>
            <v-list width="100%" v-if="subject.length">
              <v-list-item-group color="primary">
                <v-list-item v-for="(subj, idx) in subject" :key="idx" @click="view(subj, subj.CourName)">
                  <v-list-item-content>
                    <v-list-item-title>
                      <v-row class="align-center">
                        <v-col cols="12" lg="4">
                          {{ handleNameSplit(subj.CourName) }}
                        </v-col>
                        <v-col cols="12" lg="7" class="d-flex justify-end align-center">
                          <span class="" style="width: 100px">
                            <span>進度:</span>
                            <span>{{ subj.progress }}</span>
                            %
                          </span>
                          <span class="" style="width: 150px">
                            影片評價:
                            <span>{{ subj.evaluation }}</span>
                          </span>
                          <span class="" style="width: 130px">
                            理解度:
                            <span>{{ subj.rating }}</span>
                          </span>
                          <span class="" style="width: 135px">
                            測驗分數:
                            <span>{{ subj.quiz_score }}</span>
                          </span>
                        </v-col>
                        <v-col cols="12" lg="1" class="d-flex justify-start align-center">
                          <span> {{ subj.VideoLength }}分鐘 </span>
                          <!-- <v-icon>mdi-play</v-icon> -->
                        </v-col>
                      </v-row>
                    </v-list-item-title>
                  </v-list-item-content>
                </v-list-item>
              </v-list-item-group>
            </v-list>
          </v-card-actions>
        </v-card>
      </v-col>
      <!-- <v-col cols="12" lg="1"> </v-col> -->
    </v-row>
  </v-container>
</template>

<script>
import { mapGetters } from "vuex";
import {
  Cookie,
} from "../composition_api";

export default {
  props: ["name", "subjectString", "courseSeq"], // router props

  data: () => ({
    loginItem: JSON.parse(sessionStorage.getItem("user")),
    email: null,
    pwd: null,
    subjInedx: 0,
    subjectTemp: [], // 暫存處理過的課程單元列表
    subject: [], // 課程單元列表
    subjectName: null,
    courseName: null,
    fullName: null,
    limitDate: null, //* 收看期限 -- 需移除
    subjString: null,
    saveCourseSeq: null,
    courseId: null,
    courId: null,
    videoFile: null,
    lessonHid: null,
    vpoint: 0,
    timeCode: 0,
    autoCheck: false,
    summary: "",
    course_hid: "",
    lesson_hid: "",
    videoinfo_hid: "",
    lesson_duration: 0,
    course: "",
    lesson: "",
    section: 0,
    secretString: "",
    playUrlHeader: "",
    requestPath: "",
    videoSrc: "",
    urlToken: "",
    urlExpire: "",
    timecode: "",
    timeCodeIndex: [{}], // 章節播放位置
    userHid: "",
    trialAccount: false,
    isTestAccount: false
    // recordData: { process: 0, stars: 0, understand: 0, score: 0 }, // 課程紀錄資料
  }),
  computed: {
    ...mapGetters({
      getCourseEpisode: "class/getCourseEpisode",
      getCourseSubject: "class/getCourseSubject",
      getValidated: "user/getValidated",
      getCourseList: "class/getCourseList",
      getVideoProgress: "class/getVideoProgress",
      getLodQuizList: "class/getLodQuizList",
      getUserEval: "class/getUserEval",
      getUserLodRating: "class/getUserLodRating",
      getFileExchange: "class/getFileExchange",
    }),
  },
  watch: {
    getCourseEpisode(data) {
      this.handleEpisode(data);
    },
    getCourseSubject(data) {
      this.handletList(data);
    },
    getValidated(data) {
      this.validated(data);
    },
    getCourseList(data) {
      this.handleReserved(data.Courses);
    },
    getVideoProgress(data) {
      this.handleProgress(data);
    },
    getUserEval(data) {
      this.handleEval(data);
    },
    getUserLodRating(data) {
      this.handleEvalRating(data);
    },
    getLodQuizList(data) {
      this.handleQuizzes(data);
    },
    getFileExchange(data) {
      this.handleFileExchange(data);
    },
  },
  methods: {
    init() {
      const settingData = JSON.parse(Cookie.readCookie("setting") || null);

      this.stb_ip = settingData?.stb_ip;

      if (process.env.NODE_ENV === 'development') this.stb_ip = "220.134.127.146" // 測試環境

      // this.subjectName = this.name.replace(":)", " ");
      // sessionStorage.setItem("subjectName", this.subjectName); // 暫存科目名稱

      this.email = this.loginItem?.email;
      this.username = this.loginItem?.name;
      this.pwd = this.loginItem?.pwd;
      this.userHid = this.loginItem?.userHid;
      this.trialAccount = JSON.parse(this.loginItem?.trialAccount) || false;
      this.isTestAccount = JSON.parse(this.loginItem?.isTestAccount) || false;

      this.vpoint = 1; //目前固定 1 個時段扣 1 點
      this.saveCourseSeq = this.courseSeq;

      // if (this.courseSeq !== undefined) {
      //   this.saveCourseSeq = this.courseSeq;
      //   sessionStorage.setItem("courseSeq", this.courseSeq);
      // } else if (sessionStorage.getItem("courseSeq") !== null) {
      //   this.saveCourseSeq = sessionStorage.getItem("courseSeq");
      // }

      this.$emit("pageEvent", { auth: "validate" });
      this.showEpisode(this.subjectString);
    },
    showEpisode(subjString) {
      this.loading();

      // 通知產生課程單元列表
      this.subjString = subjString;

      let xmls = `<soapenv:Envelope xmlns:soapenv="http://schemas.xmlsoap.org/soap/envelope/">
      <soapenv:header/>
      <soapenv:Body>
      <PBNSTDVLS.Execute xmlns="CEK">
      <Studentpid>${this.email}</Studentpid>
      <Courseseq>${this.saveCourseSeq}</Courseseq>
      <Subjectstring>${subjString}</Subjectstring>
      </PBNSTDVLS.Execute>
      </soapenv:Body>
      </soapenv:Envelope>
      `;
      this.$store.dispatch("class/courseEpisode", xmls); // tc
    },
    handleEpisode(data) {
      let eps = data.Envelope.Body["PBNSTDVLS.ExecuteResponse"].Rtncode.__text;
      eps = parseInt(eps);
      if (eps > 0) {
        this.subjectList();
      } else {
        this.$swal({
          text: "本課程無提供影片",
          icon: "warning",
          timer: 1500,
          showConfirmButton: false,
        });
      }
    },
    subjectList() {
      // 取得單元列表
      this.$store.dispatch(
        "class/courseSubject",
        `${this.email + this.subjString}`
      ); // tc
    },
    handletList(data) {
      // console.log("data.VLS: " + JSON.stringify(data));
      if (data.VLS.StudentPID !== undefined) {
        this.lesssonRecords(data.VLS.StudentPID.VideoS.Video);
      } else {
        // 無影片
        // this.closeLoading();
        this.$swal({
          text: "本課程未提供影片!",
          icon: "warining",
          timer: 0,
          allowOutsideClick: false,
          showConfirmButton: true,
        });
      }
    },
    lesssonRecords(data) {
      if (!data) return;
      // 確保 data 是陣列
      const list = Array.isArray(data) ? data : (Array.from(data).length ? data : [data]);

      // 在賦值給 subjectTemp 之前就先初始化欄位，確保具備反應性且可列舉
      this.subjectTemp = list.map(item => ({
        ...item,
        progress: 0,
        rating: '尚未評分',
        timecode: 0, // 修正命名不一致，統一為小寫
        evaluation: '尚未評價',
        quiz_score: '無測驗題',
        timeCodeIndex: [{}], // 章節播放位置後續可能需JSON.stringify轉換
      }));

      this.subject = this.subjectTemp; // 立即顯示單元列表
      this.videoProgress();
    },
    videoProgress() {
      // 觀看進度,將多個影片集成一個陣列
      const payload = this.subjectTemp.map(value => ({
        syntax: 3,
        account: this.email,
        code: value.VideoFile
      })
      );
      this.$store.dispatch("class/videoProgress", payload);
    },
    handleProgress(data) {
      const list = Array.isArray(data) ? data : [];
      this.subjectTemp.forEach(item => {
        const match = list.find(d => d.code === item.VideoFile && d.courId === item.CourID);
        if (match) {
          item.timecode = match.timeCode || 0;
          item.progress = match.progress || 0;
          console.log('progress 匹配', item.VideoFile, item.CourID, match.timeCode, match.progress + '%');
        }
      });
      this.getEvalRatingList();
    },
    getEvalRatingList() {
      const payload = {
        syntax: 3,
        account: this.email,
        courId: this.subjectTemp[0].CourID,
      };
      this.$store.dispatch("class/userLodRating", payload);
    },
    handleEvalRating(data) {
      this.subjectTemp.forEach(item => {
        const match = data?.find(d => d.courId === item.CourID); // 115 CourID 是唯一值
        if (match) {
          if (match.evaluation !== undefined && match.evaluation)
            item.evaluation = match.evaluation + " 顆星";
          if (match.rating !== undefined && match.rating)
            item.rating = match.rating + " %";
        }
      });
      this.getUserQuizzesList(); // 暫時用不到測驗
    },
    getUserQuizzesList() {
      const payload = {
        syntax: 3,
        account: this.email,
        courId: this.subjectTemp[0].CourID,
      };
      this.$store.dispatch("class/lodQuiz", payload);
    },
    handleQuizzes(data) {
      this.subjectTemp.forEach(item => {
        const match = data?.find(d => d.code === item.VideoFile && d.courId === item.CourID);
        if (match) {
          if (match.score !== undefined && match.score)
            item.quiz_score = match.score + " 分";
        }
      });
      this.subject = [...this.subjectTemp];
      this.closeLoading();
    },
    handleNameSplit(name) {
      name = name.substring(1, name.length); // 去除開頭分號 ;
      name = name.split(";");

      // 試聽帳號不用處理老師名稱
      // if (this.email.indexOf("$") === -1) this.subjectName = this.name;

      return name[3] + " " + name[6]; // 取課堂名稱+堂數
    },
    view(data, courseName) {
      this.loading();
      this.courseName = this.handleNameSplit(courseName); // 取科目+師資+課堂名稱
      this.courseId = data.CourID;
      this.videoFile = data.VideoFile;
      this.lesson_duration = data.VideoLength * 60; // 分轉成秒
      this.timeCode = data.timecode; // 觀看進度(秒)
      this.fullName = data.CourName.substring(1); // 去除開頭的分號 ;

      if (data) {
        this.autoCheck = false;
        this.userValidate();
      }
    },
    userValidate() {
      // 驗證、通知產生預約課程資料 xml
      // console.log("CourseEpisode user validating.");
      let xmls = `<soapenv:Envelope xmlns:soapenv="http://schemas.xmlsoap.org/soap/envelope/">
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
    },
    validated(data) {
      if (
        data.Envelope.Body["PBNSTDData.ExecuteResponse"].Studentpwd.__text ===
        this.pwd
      ) {
        // console.log("CourseEpisode user validated.");
        this.checkReserved();
      } else {
        // IP 位址未被認證
        this.$swal({
          title: "您無權限",
          icon: "error",
          timer: 1500,
          allowOutsideClick: false,
          showConfirmButton: true,
        });
        this.$emit("pageEvent", { loginData: "logout" }); //* 登出
      }
    },
    checkReserved() {
      this.$eventBus.$emit("checkReservedApp", {
        stop: false,
        email: this.email,
      }); // 通知串檢查預約 API

      // 查看是否預約
      this.$store.dispatch("class/courseList", `${this.email}`);
    },
    handleReserved(data) {
      this.$eventBus.$emit("checkReservedApp", {
        stop: true,
        email: this.email,
      }); // 通知停止重串檢查預約 API

      if (
        (data.VldSub !== undefined && data.VldSub === "Y")
        || this.isTestAccount
      ) {
        // console.log("CourseEpisode: 有預約喔! :)");
        if (!this.autoCheck) {
          // 是使用者想看課，非自動檢查才進扣點流程
          if (!this.trialAccount) {
            this.pointDeduct();
          } else {
            // 試聽帳號直接看課
            this.VideoFileExchange(); // open course video via browser
          }
        }
      } else {
        // 登出學員
        this.$swal({
          title: "您尚未預約本時段",
          icon: "warning",
          timer: 0,
          allowOutsideClick: false,
          showConfirmButton: true,
        }).then((res) => {
          if (res.isConfirmed) {
            this.$emit("pageEvent", { loginData: "logout" }); //* 登出，正式時需秀出來
          }
        });
        this.closeLoading();
      }
    },
    pointDeduct() {
      // server 處理加點
      const payload = {
        syntax: "deduct", // 實際是加點
        entrance: 1,
        student_id: this.email,
        student_name: this.username,
        lesson: this.courseSeq,
        stb_ip: this.stb_ip,
        course: this.courseName,
        subjectString: this.subjString,
        course_id: this.courseId,
        video_code: this.videoFile,
      };
      this.$store.dispatch("user/lodPoint", payload);
      this.VideoFileExchange();
      this.closeLoading();
    },
    VideoFileExchange() {
      // 智基舊E化編碼轉新編碼
      this.$store.dispatch("class/videoFileExchange", {
        old_code: this.videoFile,
      });
    },
    handleFileExchange(data) {
      this.summary = '課程說明'; // 暫時使用假資料
      const newCode = data?.new_code;
      this.videoSrc = `https://ota.aivod.com.tw:28443/VOD/${newCode}.mp4`
      this.openCourse();
    },
    openCourse() {
      let params = {
        userToken: sessionStorage.getItem("token"),
        email: this.email,
        username: this.username,
        userHid: this.userHid,
        videoSrc: this.videoSrc, // 舊E化編碼轉新編碼後的播放位址
        urlToken: this.urlToken, // 中華(已棄用)
        urlExpire: this.urlExpire, // 中華(已棄用)
        name: this.courseName, // 課堂名稱
        fullName: this.fullName,
        videoFile: this.videoFile, // 智基舊E化編碼供寫紀錄用
        playTimecodes: this.timeCode, // 觀看進度(秒)
        subjectString: this.subjString,
        courseSeq: this.courseSeq,
        courseId: this.courseId,
        lessonHid: this.lesson_hid, // 中華(已棄用)
        summary: this.summary,
        timeCodeIndex: JSON.stringify(this.timeCodeIndex), // 章節段落時間戳，暫時沒有
        duration: this.lesson_duration,
        stb_ip: this.stb_ip,
      };
      params = JSON.stringify(params);

      console.log(params);

      window.LinkUrl.openCourseVideo(params);
      this.loading();
    },
    goback() {
      this.$router.push({ name: "ClassList" });
    },
    loading(isDelay) {
      this.$eventBus.$emit("loading", isDelay); // 發出 loading 需求
    },
    closeLoading() {
      this.$eventBus.$emit("loadClose"); // 發出關閉 loading
    },
  },
  created() { },
  mounted() {
    // this.$eventBus.$on("checkReserved", () => {
    //   // console.log("CourseEpisode 自動檢查");
    //   this.autoCheck = true; // 自動檢查
    //   this.userValidate();
    // });
    this.init();
  },
  beforeDestroy() {
    // removing eventBus listener
    this.$eventBus.$off("checkReserved");
  },
  beforeRouteLeave(to, from, next) {
    this.closeLoading();
    // this.$swal.close();
    next();
    return [from, to];
  },
};
</script>