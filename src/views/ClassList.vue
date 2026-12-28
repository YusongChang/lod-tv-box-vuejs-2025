<template>
  <v-container fluid>
    <v-row class="justify-center">
      <v-col cols="12">
        <div class="d-flex justify-start align-center">
          <div class="text-h6 font-weight-bold mr-4">
            {{ username }}，歡迎回來
          </div>
          <v-btn v-if="questionPending > 0" depressed color="success" class="mr-2" @click="toQuestionnaire">
            填寫課程問卷
          </v-btn>
          <v-btn v-if="questionPending <= 0" depressed class="mr-2" disabled>
            已完成
          </v-btn>
          <div>已填寫：{{ questionDone }}，未填寫：{{ questionPending }}</div>
          <v-spacer></v-spacer>
          <v-btn @click="openApp('superbox')" class="px-0 ml-4 mr-1 super-course-btn grey lighten-3" small>
          </v-btn>
          <v-btn @click="openApp('superbox')" class="px-0 mr-1 gold-course-btn grey lighten-3" small>
          </v-btn>
          <v-btn @click="linkUrl('AI')" class="px-0 mr-1 ai-course-btn grey lighten-3" small>
          </v-btn>
          <v-btn @click="linkUrl('superTest')" class="px-0 super-test-btn grey lighten-3" small>
          </v-btn>
        </div>
      </v-col>
    </v-row>
    <v-row class="justify-center">
      <v-col cols="12">
        <v-tabs v-if="classData" v-model="tab" show-arrows>
          <v-tab v-for="(name, idx) in classData" :key="idx" class="font-weight-bold">
            {{ name }}
          </v-tab>
          <!-- <v-tabs-slider color="orange"></v-tabs-slider> -->
        </v-tabs>
        <v-divider></v-divider>
        <v-tabs-items v-if="classData" v-model="tab" class="pt-3">
          <v-tab-item v-for="(cours, idx) in classData" :key="idx">
            <v-container fluid>
              <v-row v-for="(cours, idex) in pageData" :key="idex" class="justify-center">
                <v-col v-for="(item, idx) in cours" :key="idx" cols="12" xl="2" lg="2" md="12" sm="12"
                  class="px-0 py-0">
                  <v-card v-if="item.SubjectSName"
                    class="course-card d-flex justify-center align-center text-center mx-1 my-2 px-1"
                    color="indigo lighten-4" @click="goSubject(item.SubjectSName, item.SubjectString)" height="80"
                    width="200">
                    <v-card-subtitle :class="subjectSize(item.SubjectSName)" class="black--text px-0 py-2"
                      v-html="subjectName(item.SubjectSName)">
                    </v-card-subtitle>
                  </v-card>
                </v-col>
              </v-row>
              <v-row class="justify-center">
                <v-col cols="4">
                  <v-pagination v-model="pagination" :length="pageLength" :total-visible="7"></v-pagination>
                </v-col>
              </v-row>
            </v-container>
          </v-tab-item>
        </v-tabs-items>
      </v-col>
    </v-row>
    <v-dialog v-model="questionDlg" persistent max-width="500">
      <v-card>
        <v-toolbar color="warning" dark>
          <v-toolbar-title class="text-h5">課程問卷通知</v-toolbar-title>
          <v-spacer></v-spacer>
          <v-btn icon @click="questionDlg = false">
            <v-icon>mdi-close</v-icon>
          </v-btn>
        </v-toolbar>
        <v-card-text class="text-h6 py-4">
          您尚有課程問卷未完成，是否前往頁面?
        </v-card-text>
        <v-card-actions>
          <v-spacer></v-spacer>
          <v-btn color="warning" class="text-h6" dark large @click="toQuestionnaire">
            前往
            <v-icon>mdi-arrow-right</v-icon>
          </v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>
  </v-container>
</template>

<script>
// 班級與科目列表
import { mapGetters } from "vuex";
import { Cookie } from "../composition_api";

export default {
  data: () => ({
    tab: 0,
    loginItem: JSON.parse(sessionStorage.getItem("user")),
    username: "",
    email: "",
    pwd: "",
    classData: [],
    courseList: [],
    courseSeq: [],
    distrList: [],
    pagination: 1,
    paginationTemp: 1,
    pageLength: 0,
    pageStart: 0,
    pageEnd: 0,
    pageData: [],
    autoCheck: false,
    subjStringArr: [],
    selectCourseSeq: null,
    listData: [],
    limitDate: [],
    selectLimitDate: "",
    stb_ip: null,
    quetionnaireCreate: [],
    questionDlg: false,
    questionDone: 0,
    questionPending: 0,
    isTestAccount: false
  }),

  computed: {
    ...mapGetters({
      getCourseList: "class/getCourseList", // src/store/modules/class.js
      getValidated: "user/getValidated",
      getQuestionnaireCreate: "class/getQuestionnaireCreate",
    }),
  },
  watch: {
    getCourseList(data) {
      this.handleReserved(data.Courses);
    },
    tab: function (tab) {
      this.tab = tab;
      this.handleTabPage();
    },
    getValidated(data) {
      this.validated(data);
    },
    pagination: function (page) {
      this.distrPage(page);
    },
    getQuestionnaireCreate(data) {
      this.handleCreate(data);
    },
  },
  methods: {
    init() {
      const settingData = JSON.parse(Cookie.readCookie("setting") || null);

      this.stb_ip = settingData?.stb_ip;

      if (process.env.NODE_ENV === 'development') this.stb_ip = "220.134.127.146" // 測試環境

      this.username = this.loginItem?.name;
      this.email = this.loginItem?.email;
      this.pwd = this.loginItem?.pwd;
      this.trialAccount = JSON.parse(this.loginItem?.trialAccount) || false;
      this.isTestAccount = JSON.parse(this.loginItem?.isTestAccount) || false;

      this.tab = sessionStorage.getItem("tabs")
        ? parseInt(sessionStorage.getItem("tabs"))
        : 0;

      this.userValidate();
    },
    userValidate() {
      this.loading();
      // 驗證、通知產生預約課程資料 xml
      // console.log("ClassList user validating.");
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
        // console.log("ClassList user validated.");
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

      this.$store.dispatch("class/courseList", `${this.email}`); // 包含課程資料
    },
    handleReserved(data) {
      // console.log(data);
      this.$eventBus.$emit("checkReservedApp", {
        stop: true,
        email: this.email,
      }); // 通知停止重串檢查預約 API
      if (
        (data.VldSub !== undefined && data.VldSub === "Y")
        || this.isTestAccount
      ) {
        console.log("ClassList: 有預約喔! :)");
      } else {
        // 登出學員
        this.$swal({
          title: "您尚未預約本時段",
          icon: "warning",
          timer: 0,
          showConfirmButton: true,
          allowOutsideClick: false,
        }).then((res) => {
          if (res.isConfirmed) {
            this.$emit("pageEvent", { loginData: "logout" }); //* 登出，正式時需秀出來
          }
        });
        this.closeLoading();
      }

      if (this.autoCheck) return; // 自動檢查不須再儲存資料

      this.classData = [];
      this.courseSeq = [];
      this.subjStringArr = [];
      this.courseList = [];
      this.limitDate = [];

      this.extractCourse(data);
      // if (Array.from(data.Course).length > 0) {
      //   // 儲存資料
      //   for (let i = 0; i < data.Course.length; i++) {
      //     // let endDate = data.Course[i].VDate.split(";")[1]; //* 需移除
      //     // this.limitDate.push(endDate);  //* 需移除
      //     this.classData.push(data.Course[i].CourseName);
      //     this.courseSeq.push(data.Course[i].CourseSeq);
      //     this.subjStringArr.push(
      //       data.Course[i].SubjectS.Subject[0].SubjString
      //     ); // 編碼取第一個即可
      //   }

      //   this.courseList = data.Course;
      // } else {
      //   this.limitDate.push(data.Course.VDate);
      //   this.classData.push(data.Course.CourseName);
      //   this.courseSeq.push(data.Course.CourseSeq);
      //   this.courseList.push(data.Course);
      //   this.subjStringArr.push(data.Course.SubjectS.Subject[0].SubjString);
      // }

      // let list = JSON.stringify({
      //   courseSeq: this.courseSeq,
      //   list: this.courseList,
      // });
      // sessionStorage.setItem("courseList", list);

      // this.selectLimitDate = this.limitDate[0]; //* 第一個看課期限 -- 需移除
    },
    distrColumn(listArr) {
      // 分配一列 5 欄
      let distArr = []; // 1維
      let distArrTwo = []; // 2維
      let distList = []; // 3 維
      let subjectString = [];
      listArr.forEach((element) => {
        if (Array.isArray(element.SubjectS.Subject)) {
          for (let i = 1; i <= element.SubjectS.Subject.length; i++) {
            subjectString.push(element.SubjectS.Subject[i - 1].SubjectString);
            if (distArr.length < 5) {
              distArr.push(element.SubjectS.Subject[i - 1]);
            } else {
              distArrTwo.push(distArr); //  push array in if its length = 5
              distArr = []; // empty array
              distArr.push(element.SubjectS.Subject[i - 1]); // repush new element
            }
          }
        } else {
          subjectString.push(element.SubjectS.Subject.SubjectString);
          distArr.push(element.SubjectS.Subject);
        }

        if (distArr.length > 0) distArrTwo.push(distArr); //push array of not fill 5 element
        distArr = [];

        distList.push(distArrTwo);
        distArrTwo = [];

        this.quetionnaireCreate.push({
          CourseName: element.CourseName,
          VDate: element.VDate,
          SubjectString: subjectString,
        });
        subjectString = [];
      });
      this.distrList = distList;
      this.questionnaireCreate();
      this.distrPage();
    },
    distrPage() {
      if (Array.from(this.distrList) < 1) return;

      // 分配分頁資料 6列一頁
      let rows =
        this.distrList[this.tab].length >= 6
          ? 6
          : this.distrList[this.tab].length;

      let minusRes = this.pagination - this.paginationTemp; // 當前頁碼減上次頁碼
      let times = Math.abs(minusRes); // 索引起始與結束位置乘倍計算

      if (minusRes > 0) {
        this.pageStart += rows * times;
        this.pageEnd += rows * times;
      } else if (minusRes < 0) {
        this.pageStart -= rows * times;
        this.pageEnd -= rows * times;
      } else {
        this.pageStart = 0;
        this.pageEnd = rows;
      }

      // page 1: array 0~6 、 page 2: array 7~13
      this.pageData = this.distrList[this.tab].slice(
        this.pageStart,
        this.pageEnd
      );

      this.pageLength = Math.ceil(this.distrList[this.tab].length / rows);

      this.paginationTemp = this.pagination;
    },
    questionnaireCreate() {
      // 試聽帳號不需建立問卷
      if (!this.trialAccount) {
        // 問卷建立、取得填寫數量
        this.$store.dispatch("class/questionnaireCreate", {
          account: this.email,
          list: this.quetionnaireCreate,
        });
      } else {
        this.closeLoading();
      }
    },
    handleCreate(data) {
      this.quetionnaireCreate = [];

      this.questionDone =
        data.done !== undefined && data.done !== null ? data.done : 0;
      this.questionPending =
        data.pending !== undefined && data.pending !== null ? data.pending : 0;

      if (this.questionPending > 0) {
        this.questionDlg = true;
      }
      this.closeLoading();
    },
    handleTabPage() {
      // 選考試別
      this.selectCourseSeq = null;
      this.selectCourseSeq = this.courseSeq[this.tab];
      this.pagination = 1; // 頁碼復原
      this.distrPage();
      sessionStorage.setItem("tabs", this.tab);
    },
    subjectName(subjectName) {
      subjectName = subjectName.split(":)");
      let chars = [];
      let str = "";
      let secStr = "";

      if (subjectName[0].length > 10) {
        // 取得第一行
        chars = subjectName[0].split("");
        chars.forEach((ws, idx) => {
          if (idx <= 9) {
            str += ws;
          } else {
            secStr += ws;
          }
        });
      } else {
        str = subjectName[0];
      }

      str += "<br/>";

      if (secStr.length > 10) {
        // 處理第二行
        secStr = secStr.substring(0, 10) + "...";
      }

      if (secStr != "") {
        secStr += "<br/>";
      }

      str += secStr;
      str += subjectName[1]; // 老師名

      return str;
    },
    subjectSize(subjectName) {
      subjectName = subjectName.split(":)");
      if (subjectName[0].length > 10) {
        return "text-body-2";
      } else {
        return "text-body-1";
      }
    },
    goSubject(subjectName, subjectString) {
      // console.log(subjectName + ",CourseSeq:", this.selectCourseSeq);
      this.$router.push({
        name: "CourseEpisode", // 轉至看課程單元
        params: {
          name: subjectName,
          subjectString: subjectString,
          courseSeq: this.selectCourseSeq,
        },
      });
    },
    extractCourse(data) {
      // 考試別與科目分離
      console.log("ClassList Data", JSON.stringify(data))
      if (Array.from(data.Course).length > 1) {
        for (let i = 0; i < data.Course.length; i++) {
          // let endDate = data.Course[i].VDate.split(";")[1]; //* 需移除
          // this.limitDate.push(endDate);  //* 需移除
          this.classData.push(data.Course[i].CourseName);
          this.courseSeq.push(data.Course[i].CourseSeq);
        }

        this.courseList = data.Course;
      } else {
        // 若 Course 為 Object 表示為  試聽帳號 或 一般帳號
        let courseName = data.Course.CourseName;

        if (Array.isArray(courseName)) {
          // "試聽帳號"
          courseName.forEach((cn, index) => {
            this.classData.push(cn);
            // console.log(cn);

            this.courseSeq.push(data.Course.CourseSeq[index]);

            if (data.Course.SubjectS[index].Subject === undefined) {
              // 若無科目則加入空資料
              this.defineProperty(data.Course.SubjectS[index], {
                Subject: [{ SubjectString: "" }],
              });
            }

            this.courseList.push({
              CourseName: cn,
              CourseSeq: data.Course.CourseSeq[index],
              SubjectS: { Subject: data.Course.SubjectS[index].Subject },
            });
          });
        } else {
          // "一般帳號"
          this.limitDate.push(data.Course.VDate);
          this.classData.push(data.Course.CourseName);
          this.courseSeq.push(data.Course.CourseSeq);
          this.courseList.push(data.Course);
        }
      }
      this.distrColumn(this.courseList); // 分配欄位、分頁
      this.selectCourseSeq = this.courseSeq[this.tab]; // 第一個班選課序列
    },
    defineProperty(obj, value) {
      // 物件陣列新增屬性與值
      Object.keys(value).forEach((key) => {
        Object.defineProperty(obj, key, {
          value: value[key],
          writable: true,
        });
      });
    },
    showEpisode(subjString) {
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
      if (eps <= 0) {
        //"尚未開課";
      }
    },
    loading() {
      this.$eventBus.$emit("loading"); // 發出 loading 需求
    },
    closeLoading() {
      this.$eventBus.$emit("loadClose"); // 發出關閉 loading
    },
    openApp(appName) {
      let url = "";
      if (window.LinkUrl !== undefined) {
        switch (appName) {
          case "superbox":
            url = "com.cek.superboxapp";
            break;
          default:
            break;
        }
        window.LinkUrl.openApp(url);
      } else {
        this.loginFailed("很抱歉無法開啟");
      }
    },
    linkUrl(url) {
      let isWebView = true;
      if (window.LinkUrl !== undefined) {
        switch (url) {
          case "AI":
            url = "https://www.ai-dux.com/auth/login";
            break;
          case "superTest":
            url = "https://cek.ailead365.com/auth/login";
            break;
          default:
            break;
        }
        window.LinkUrl.open(url, isWebView);
      }
    },
    toQuestionnaire() {
      this.$router.push({ name: "QuestionnaireList" });
    },
  },
  created() {
    // this.$eventBus.$on("checkReserved", () => {
    //   console.log("ClassList 自動檢查");
    //   this.autoCheck = true; // 自動檢查
    //   this.userValidate();
    // });
  },
  mounted() {
    this.init();
  },
  beforeDestroy() {
    // removing eventBus listener
    this.$eventBus.$off("checkReserved");
  },
};
</script>

<style scoped>
.borderLeft {
  border-radius: 50px 0px 50px 0px !important;
}

.borderRight {
  border-radius: 0px 50px 0px 50px !important;
}

.border {
  border: 2px solid yellow !important;
}
</style>
