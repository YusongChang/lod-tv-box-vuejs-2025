<template>
  <v-container fluid>
    <v-row class="justify-center">
      <v-col cols="12" xl="10" class="d-flex align-center">
        <div class="text-h6 font-weight-bold mr-4">課程問卷</div>
        <v-btn depressed color="success" class="mr-2" @click="toClassList">
          回我的課程
        </v-btn>
        <v-spacer></v-spacer>
        <div class="mr-2">
          已填寫：{{ questionDone }}，未填寫：{{ questionPending }}
        </div>
      </v-col>
    </v-row>
    <v-row class="justify-center">
      <v-col cols="12" xl="10">
        <v-card>
          <v-tabs v-if="pageCourseName" v-model="tab" show-arrows>
            <v-tab v-for="(name, idx) in pageCourseName" :key="idx" class="font-weight-bold">
              {{ name }}
            </v-tab>
          </v-tabs>
          <v-divider></v-divider>
          <v-tabs-items v-if="pageCourseName" v-model="tab">
            <v-tab-item v-for="(pgs, idex) in pageCourseName" :key="idex">
              <v-card-text>
                <v-row v-for="(cours, idex) in pageData" :key="idex">
                  <v-col cols="1"></v-col>
                  <v-col v-for="(item, idx) in cours" :key="idx" cols="12" xl="2" lg="2" md="12" sm="12"
                    class="px-1 py-0">
                    <v-card class="course-card text-center mx-2 my-2" outlined height="172" width="250">
                      <v-card-subtitle :class="subjectSize(
                        item.course_name + ':)' + item.teacher_name
                      )
                        " class="black--text px-0 py-2" v-html="subjectName(
                          item.course_name + ':)' + item.teacher_name
                        )
                          ">
                      </v-card-subtitle>
                      <v-card-text class="py-0">
                        {{ item.finish_time ? item.finish_time : "--" }}
                      </v-card-text>
                      <v-card-actions class="justify-center">
                        <v-btn v-if="!item.finish" color="success" @click="fillOut(item)">未填寫</v-btn>
                        <v-btn v-if="item.finish" disabled>已填寫</v-btn>
                      </v-card-actions>
                    </v-card>
                  </v-col>
                  <v-col cols="1"></v-col>
                </v-row>
                <v-row class="justify-center">
                  <v-col cols="4">
                    <v-pagination v-model="pagination" :length="pageLength" :total-visible="7"></v-pagination>
                  </v-col>
                </v-row>
              </v-card-text>
            </v-tab-item>
          </v-tabs-items>
        </v-card>
      </v-col>
    </v-row>
    <v-dialog v-model="fillQuestionDlg" max-width="800" persistent :retain-focus="false">
      <v-card>
        <!-- <v-toolbar elevation="0">
          <div class="text-h6 font-weight-bold">{{ questionnaireTitle }}</div>
          <v-spacer></v-spacer>
          <v-btn icon color="black" dark @click="fillQuestionDlg = false">
            <v-icon>mdi-close</v-icon>
          </v-btn>
        </v-toolbar>
        <v-divider></v-divider> -->
        <v-card-title>
          <div class="font-weight-bold">科目：</div>
          {{ questionCourse }}
          <v-spacer></v-spacer>
          <v-btn icon color="black" dark @click="fillQuestionDlg = false">
            <v-icon>mdi-close</v-icon>
          </v-btn>
        </v-card-title>
        <v-card-title class="pt-2 mb-5">
          <div class="font-weight-bold">師資：</div>
          {{ questionTeacher }}
        </v-card-title>
        <v-card-text class="py-5">
          <v-row v-for="(item, index) in questionList" :key="index">
            <v-col>
              <v-row>
                <v-col>
                  <div class="font-weight-bold black--text">
                    {{ index + 1 }}.{{ item.title }}
                  </div>
                </v-col>
              </v-row>
              <v-row>
                <v-col>
                  <v-radio-group v-model="choiceAnswers[index]" row
                    @change="choiceGetAns(choiceAnswers[index], item.id)">
                    <v-radio v-for="opt in item.options" :key="opt.title" :label="opt.title" :value="opt.title"
                      class="mr-10 grey--text text--darken-3"></v-radio>
                  </v-radio-group>
                </v-col>
              </v-row>
            </v-col>
          </v-row>
        </v-card-text>
        <v-card-actions>
          <v-spacer></v-spacer>
          <v-btn dark @click="send">送出</v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>
  </v-container>
</template>

<script>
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
    subjects: [],
    pageCourseName: [],
    distrList: [],
    pagination: 1,
    paginationTemp: 1,
    pageLength: 0,
    pageStart: 0,
    pageEnd: 0,
    pageData: [],
    selectCourseSeq: null,
    listData: [],
    limitDate: [],
    selectLimitDate: "",
    stb_ip: null,
    questionDone: 0,
    questionPending: 0,
    id: null,
    fillQuestionDlg: false,
    fillStartTime: null,
    quetionnaireCreate: [],
    questionnaireTitle: "",
    questionCourse: "",
    questionTeacher: "",
    questionList: [],
    choiceAnswers: [],
    answerArr: [],
    isTestAccount: false
  }),

  computed: {
    ...mapGetters({
      getCourseList: "class/getCourseList",
      getValidated: "user/getValidated",
      getQuestionnaireCount: "class/getQuestionnaireCount",
      getQuestionnaireCreate: "class/getQuestionnaireCreate",
      getQuestionFillData: "class/getQuestionFillData",
      getQuestionnaireSubmit: "class/getQuestionnaireSubmit",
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
    getQuestionnaireCount(data) {
      this.handleQuestCount(data);
    },
    getQuestionnaireCreate(data) {
      this.handleCreate(data);
    },
    getQuestionFillData(data) {
      this.handleFillQuestion(data);
    },
    getQuestionnaireSubmit(data) {
      this.handleSubmit(data);
    },
  },
  methods: {
    init() {
      const settingData = JSON.parse(Cookie.readCookie("setting") || null);

      this.stb_ip = settingData?.stb_ip;

      if (process.env.NODE_ENV === 'development') this.stb_ip = "220.134.127.146" // 測試環境

      this.username = this.loginItem.name;
      this.email = this.loginItem.email;
      this.pwd = this.loginItem.pwd;
      this.isTestAccount = JSON.parse(this.loginItem?.isTestAccount) || false;

      this.tab = sessionStorage.getItem("questionTabs")
        ? parseInt(sessionStorage.getItem("questionTabs"))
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
        this.closeLoading();
        // IP 位址未被認證
        this.$swal({
          title: "無權限!",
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
      this.$eventBus.$emit("checkReservedApp", {
        stop: true,
        email: this.email,
      }); // 通知停止重串檢查預約 API

      if (
        (data.VldSub === undefined || data.VldSub !== "Y")
        && !this.isTestAccount // 未預約且非測試帳號
      ) {
        this.closeLoading();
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
      } else {
        let subjectString = [];

        if (Array.isArray(data.Course)) {
          data.Course.forEach((element) => {
            if (Array.isArray(element.SubjectS.Subject)) {
              for (let i = 1; i <= element.SubjectS.Subject.length; i++) {
                subjectString.push(
                  element.SubjectS.Subject[i - 1].SubjectString
                );
              }
            } else {
              subjectString.push(element.SubjectS.Subject.SubjectString);
            }
            this.quetionnaireCreate.push({
              CourseName: element.CourseName,
              VDate: element.VDate,
              SubjectString: subjectString,
            });
            subjectString = [];
          });
        } else {
          if (Array.isArray(data.Course.SubjectS.Subject)) {
            for (let i = 1; i <= data.Course.SubjectS.Subject.length; i++) {
              subjectString.push(
                data.Course.SubjectS.Subject[i - 1].SubjectString
              );
            }
          } else {
            subjectString.push(data.Course.SubjectS.Subject.SubjectString);
          }
          this.quetionnaireCreate.push({
            CourseName: data.Course.CourseName,
            VDate: data.Course.VDate,
            SubjectString: subjectString,
          });
        }
        this.questionnaireCreate();
      }
    },
    questionnaireCount() {
      // 問卷填寫數量
      this.$store.dispatch("class/questionnaireCount", { account: this.email });
      this.loading();
    },
    handleQuestCount(data) {
      this.questionDone = data.done;
      this.questionPending = data.pending;
      this.questionnaireCreate();
    },
    questionnaireCreate() {
      // 問卷填寫數量
      this.$store.dispatch("class/questionnaireCreate", {
        account: this.email,
        list: this.quetionnaireCreate,
      });
    },
    handleCreate(data) {
      this.quetionnaireCreate = [];
      this.pageCourseName = [];
      this.distrList = [];

      this.questionDone =
        data.done !== undefined && data.done !== null ? data.done : 0;
      this.questionPending =
        data.pending !== undefined && data.pending !== null ? data.pending : 0;

      // 分配一列 5 欄
      let distArr = []; // 1維
      let distArrTwo = []; // 2維
      let distList = []; // 3 維

      Object.keys(data.list).forEach((key) => {
        this.pageCourseName.push(data.list[key].CourseName);
        data.list[key].CourseList.forEach((element) => {
          if (distArr.length < 5) {
            distArr.push(element);
          } else {
            distArrTwo.push(distArr); //  push array in if its length = 5
            distArr = [];
            distArr.push(element); // repush new element to next row
          }
        });

        if (distArr.length > 0) distArrTwo.push(distArr); //push array of not fill 5 element

        distList.push(distArrTwo);

        distArr = [];
        distArrTwo = [];
      });

      this.distrList = Array.from(distList);
      this.distrPage();
    },
    fillOut(item) {
      this.questionCourse = item.course_name;
      this.questionTeacher = item.teacher_name;
      this.$store.dispatch("class/questionFillData", { id: item.survey_id });
    },
    handleFillQuestion(data) {
      this.choiceAnswers = [];
      this.id = data.survey_data.id;
      let title = data.survey_data.unique_course.split(";");
      title.splice(title.length - 1, 1);
      title.splice(title.length - 1, 1);
      this.questionnaireTitle = title.join(" ");
      this.questionList = data.questions;
      this.fillQuestionDlg = true;
      this.fillStartTime = this.getTime();
    },
    choiceGetAns(answer, id) {
      if (this.answerArr.length) {
        this.answerArr = this.answerArr.filter((val) => val.question_id !== id);
      }

      this.answerArr.push({ question_id: id, selected_option_title: answer });
    },
    send() {
      if (this.questionList.length !== this.answerArr.length) {
        this.$swal({
          text: "有題目未填寫",
          icon: "error",
          timer: 1500,
          showConfirmButton: false,
        });
        return false;
      }

      const finishTime = this.getTime();

      const duration = parseInt((finishTime - this.fillStartTime) / 1000);

      const payload = {
        survey_id: this.id,
        duration: duration,
        answers: this.answerArr,
      };
      this.$store.dispatch("class/questionnaireSubmit", payload);
    },
    handleSubmit() {
      this.fillQuestionDlg = false;
      this.userValidate();
    },
    getTime() {
      if (!Date.now) {
        Date.now = function now() {
          return new Date().getTime();
        };
      } else {
        return Date.now();
      }
    },
    distrPage() {
      if (this.distrList.length < 1 || this.distrList[this.tab] === undefined) {
        return;
      }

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

      this.closeLoading();
    },
    handleTabPage() {
      // 選考試別
      this.selectCourseSeq = null;
      this.selectCourseSeq = this.courseSeq[this.tab];
      this.pagination = 1; // 頁碼復原
      this.distrPage();
      sessionStorage.setItem("questionTabs", this.tab);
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
    loading() {
      this.$eventBus.$emit("loading"); // 發出 loading 需求
    },
    closeLoading() {
      this.$eventBus.$emit("loadClose"); // 發出關閉 loading
    },
    toClassList() {
      this.$router.push({ name: "ClassList" });
    },
  },
  created() { },
  mounted() {
    this.init();
  },
  beforeDestroy() { },
};
</script>