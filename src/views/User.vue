<!-- 學員:看課專區頁面 -->
<template>
  <v-container fluid>
    <v-row>
      <v-col cols="12" lg="1"> </v-col>
      <v-col cols="12" lg="10">
        <v-tabs v-model="tab" show-arrows>
          <v-tab> 看課紀錄 </v-tab>
          <v-tab> 收藏課程 </v-tab>
          <!-- <v-tab> 我的筆記 </v-tab> -->
          <v-tab> 測驗紀錄 </v-tab>
          <v-tab> 課程評價 </v-tab>
          <v-tab> 理解度評分 </v-tab>
          <v-tab-item>
            <v-card-title class="justify-space-between">
              <div>收視過的影片</div>
              <v-btn icon class="mr-2" @click="showFilter" title="篩選日期">
                <v-icon> mdi-calendar-range </v-icon>
                <span>篩選</span>
              </v-btn>
            </v-card-title>
            <v-card-text class="pb-0">
              {{ filterText }}
            </v-card-text>
            <v-container>
              <v-row>
                <v-container>
                  <v-expansion-panels accordion v-if="pageLocate === 'record'">
                    <v-expansion-panel v-for="(item, idx) in pageData" :key="idx">
                      <v-expansion-panel-header expand-icon="">
                        <v-toolbar flat dense @click="
                          checkVideo(
                            item.courName,
                            item.courseSeq,
                            item.subjectString,
                            item.courId,
                            item.code,
                            item.title,
                            item.timeCode,
                            item.duration,
                            item.updated_date + ' ' + item.updated_time
                          )
                          ">
                          <span class="mr-2"> {{ item.courName }}</span>
                          <span class="mr-2">
                            進度
                            {{
                              Math.round((item.timeCode / item.duration) * 100)
                            }}
                            %</span>
                          <span class="mr-2">{{
                            item.updated_date + " " + item.updated_time
                          }}</span>
                        </v-toolbar>
                      </v-expansion-panel-header>
                      <!-- <v-expansion-panel-content>
                      <v-list-item-subtitle
                        class="text-left font-weight-black"
                      >
                        <v-simple-table>
                          <thead>
                            <tr>
                              <th>單元</th>
                              <th>觀看</th>
                              <th>進度</th>
                              <th>最後觀看</th>
                            </tr>
                          </thead>
                          <tbody>
                            <tr
                              @click="
                                checkVideo(
                                  item.course.hid,
                                  item.course.title,
                                  item.lesson.title,
                                  item.course.code,
                                  item.timecode,
                                  item.updated_at
                                )
                              "
                            >
                              <td>{{ item.lesson.title }}</td>
                              <td>{{ formatTime(item.timecode) }}</td>
                              <td>
                                {{
                                  parseInt(
                                    (item.timecode / item.duration) * 100
                                  )
                                }}%
                              </td>
                              <td>{{ item.updated_at }}</td>
                            </tr>
                          </tbody>
                        </v-simple-table>
                      </v-list-item-subtitle>
                    </v-expansion-panel-content> -->
                    </v-expansion-panel>
                  </v-expansion-panels>
                </v-container>
              </v-row>
              <v-row class="mt-0">
                <v-col cols="12">
                  <v-pagination class="my-0" v-model="recordPage" :total-visible="7"
                    :length="pageLength"></v-pagination>
                </v-col>
              </v-row>
            </v-container>
          </v-tab-item>
          <v-tab-item>
            <v-card-title class="pb-0">收藏的課程
              <v-icon color="red">mdi-heart</v-icon>
            </v-card-title>
            <v-card-text>{{ recrdRes }}</v-card-text>
            <v-container class="pt-1">
              <v-row>
                <v-container>
                  <v-expansion-panels accordion v-if="pageLocate === 'favour'">
                    <v-expansion-panel v-for="(item, idx) in pageData" :key="idx">
                      <v-expansion-panel-header expand-icon="">
                        <v-toolbar flat dense @click="
                          checkVideo(
                            item.courName,
                            item.courseSeq,
                            item.subjectString,
                            item.courId,
                            item.code,
                            item.title,
                            item.timeCode,
                            item.duration,
                            item.updated_date + ' ' + item.updated_time
                          )
                          ">
                          {{ item.courName }}
                        </v-toolbar>
                      </v-expansion-panel-header>
                      <!-- <v-expansion-panel-content>
                      <v-list-item-subtitle
                        class="text-left font-weight-black"
                      >
                        <v-simple-table>
                          <thead>
                            <tr>
                              <th>單元</th>
                            </tr>
                          </thead>
                          <tbody>
                            <tr>
                              <td>{{ item.lesson_title }}</td>
                            </tr>
                          </tbody>
                        </v-simple-table>
                      </v-list-item-subtitle>
                    </v-expansion-panel-content> -->
                    </v-expansion-panel>
                  </v-expansion-panels>
                </v-container>
              </v-row>
              <v-row class="mt-0">
                <v-col cols="12">
                  <v-pagination class="my-0" v-model="pagination" :total-visible="7"
                    :length="pageLength"></v-pagination>
                </v-col>
              </v-row>
            </v-container>
          </v-tab-item>
          <!-- <v-tab-item>
          <v-card-title>我的筆記</v-card-title>
          <v-card-text>{{ recrdRes }}</v-card-text>
          <v-container>
            <v-row>
              <v-container>
                <v-expansion-panels accordion v-if="pageLocate === 'note'">
                  <v-expansion-panel
                    v-for="(item, idx) in pageData"
                    :key="idx"
                  >
                    <v-expansion-panel-header>
                      <v-toolbar flat dense>
                        {{ item.lesson.course_title }}
                      </v-toolbar>
                    </v-expansion-panel-header>
                    <v-expansion-panel-content>
                      <v-list-item-subtitle
                        class="text-left font-weight-black"
                      >
                        <v-simple-table>
                          <thead>
                            <tr>
                              <th>單元</th>
                              <th>時間</th>
                              <th>內容</th>
                              <th>日期</th>
                              <th>操作</th>
                            </tr>
                          </thead>
                          <tbody>
                            <tr
                              v-for="(nots, idx) in item.notes"
                              :key="idx"
                              @click="
                                checkVideo(
                                  item.lesson.title,
                                  item.code,
                                  nots.timecode
                                )
                              "
                            >
                              <td>{{ item.lesson.title }}</td>
                              <td>{{ formatSecond(nots.timecode) }}</td>
                              <td>{{ nots.note }}</td>
                              <td>{{ formatDate(nots.time) }}</td>
                              <td>
                                <v-menu>
                                  <template v-slot:activator="{ attrs, on }">
                                    <v-btn
                                      v-bind="attrs"
                                      color="orange"
                                      v-on="on"
                                      icon
                                    >
                                      <v-icon>mdi-dots-vertical</v-icon>
                                    </v-btn>
                                  </template>

<v-list>
  <v-list-item>
    <v-btn text small color="orange" @click="editDialog(nots)"><v-icon>edit</v-icon></v-btn>
  </v-list-item>
  <v-list-item>
    <v-btn text small color="error" @click="deleteDialog(nots)"><v-icon>delete</v-icon></v-btn>
  </v-list-item>
</v-list>
</v-menu>
</td>
</tr>
</tbody>
</v-simple-table>
</v-list-item-subtitle>
</v-expansion-panel-content>
</v-expansion-panel>
</v-expansion-panels>
</v-container>
</v-row>
<v-row class="mt-0">
  <v-col cols="12">
    <v-pagination class="my-0" v-model="pagination" :total-visible="7" :length="pageLength"></v-pagination>
  </v-col>
</v-row>
</v-container>
</v-tab-item> -->
          <v-tab-item>
            <v-card-title class="pb-0">測驗紀錄</v-card-title>
            <v-card-text>{{ recrdRes }}</v-card-text>
            <v-container class="pt-1">
              <v-row>
                <v-container>
                  <v-expansion-panels accordion v-if="pageLocate === 'quizz'">
                    <v-expansion-panel v-for="(quiz, idx) in pageData" :key="idx">
                      <v-expansion-panel-header expand-icon="">
                        <v-toolbar flat dense>
                          <span class="mr-2">
                            {{ quiz.courName }}
                          </span>
                          <span class="mr-2"> 分數 {{ quiz.score }} </span>
                          <span>
                            {{ quiz.updated_at }}
                          </span>
                        </v-toolbar>
                      </v-expansion-panel-header>
                      <!-- <v-expansion-panel-content>
                      <v-list-item-subtitle
                        class="text-left font-weight-black"
                      >
                        <v-simple-table>
                          <thead>
                            <tr>
                              <th>單元</th>
                              <th>分數</th>
                              <th>日期</th>
                            </tr>
                          </thead>
                          <tbody>
                            <tr
                              v-for="(item, index) in quiz.quizzesRecord"
                              :key="index"
                            >
                              <td>{{ item.lessonTitle }}</td>
                              <td>{{ item.score }}</td>
                              <td>{{ item.time }}</td>
                            </tr>
                          </tbody>
                        </v-simple-table>
                      </v-list-item-subtitle>
                    </v-expansion-panel-content> -->
                    </v-expansion-panel>
                  </v-expansion-panels>
                </v-container>
              </v-row>
              <v-row class="mt-0">
                <v-col cols="12">
                  <v-pagination class="my-0" v-model="pagination" :total-visible="7"
                    :length="pageLength"></v-pagination>
                </v-col>
              </v-row>
            </v-container>
          </v-tab-item>
          <v-tab-item>
            <v-card-title class="pb-0">課程評價</v-card-title>
            <v-card-text>{{ recrdRes }}</v-card-text>
            <v-container class="pt-1">
              <v-row>
                <v-col cols="12">
                  <v-expansion-panels accordion v-if="pageLocate === 'evaluation'">
                    <v-expansion-panel v-for="(evals, idx) in pageData" :key="idx">
                      <v-expansion-panel-header expand-icon="">
                        <v-toolbar flat dense>
                          <span class="mr-2">
                            {{ evals.courName }}
                          </span>
                          <span class="mr-2">評價 {{ evals.evaluation }} 顆星
                          </span>
                          <span>
                            {{ evals.updated_at }}
                          </span>
                        </v-toolbar>
                      </v-expansion-panel-header>
                      <!-- <v-expansion-panel-content>
                      <v-list-item-subtitle
                        class="text-left font-weight-black"
                      >
                        <v-simple-table>
                          <thead>
                            <tr>
                              <th>單元</th>
                              <th>星數</th>
                              <th>日期</th>
                            </tr>
                          </thead>
                          <tbody>
                            <tr
                              v-for="(rating, idx) in ratings.ratings"
                              :key="idx"
                            >
                              <td>{{ rating.lesson }}</td>
                              <td>{{ rating.rating }} 顆星</td>
                              <td>{{ rating.date }}</td>
                            </tr>
                          </tbody>
                        </v-simple-table>
                      </v-list-item-subtitle>
                    </v-expansion-panel-content> -->
                    </v-expansion-panel>
                  </v-expansion-panels>
                </v-col>
              </v-row>
              <v-row class="mt-0">
                <v-col cols="12">
                  <v-pagination class="my-0" v-model="pagination" :total-visible="7"
                    :length="pageLength"></v-pagination>
                </v-col>
              </v-row>
            </v-container>
          </v-tab-item>
          <v-tab-item>
            <v-card-title class="pb-0">理解度評分</v-card-title>
            <v-card-text>{{ recrdRes }}</v-card-text>
            <v-container class="pt-1">
              <v-row>
                <v-col cols="12">
                  <v-expansion-panels accordion v-if="pageLocate === 'rating'">
                    <v-expansion-panel v-for="(ratings, idx) in pageData" :key="idx">
                      <v-expansion-panel-header expand-icon="">
                        <v-toolbar flat dense>
                          <span class="mr-2">
                            {{ ratings.courName }}
                          </span>
                          <span class="mr-2">
                            理解度 {{ ratings.rating }}%
                          </span>
                          <span>
                            {{ ratings.updated_at }}
                          </span>
                        </v-toolbar>
                      </v-expansion-panel-header>
                      <!-- <v-expansion-panel-content>
                      <v-list-item-subtitle
                        class="text-left font-weight-black"
                      >
                        <v-simple-table>
                          <thead>
                            <tr>
                              <th>單元</th>
                              <th>分數</th>
                              <th>日期</th>
                            </tr>
                          </thead>
                          <tbody>
                            <tr
                              v-for="(rating, idx) in evas.ratings"
                              :key="idx"
                            >
                              <td>{{ rating.lesson }}</td>
                              <td>{{ rating.rating }} %</td>
                              <td>{{ rating.date }}</td>
                            </tr>
                          </tbody>
                        </v-simple-table>
                      </v-list-item-subtitle>
                    </v-expansion-panel-content> -->
                    </v-expansion-panel>
                  </v-expansion-panels>
                </v-col>
              </v-row>
              <v-row class="mt-0">
                <v-col cols="12">
                  <v-pagination class="my-0" v-model="pagination" :total-visible="7"
                    :length="pageLength"></v-pagination>
                </v-col>
              </v-row>
            </v-container>
          </v-tab-item>
        </v-tabs>
        <v-dialog v-model="editWindows" max-width="500px">
          <v-card>
            <v-card-title>
              <span class="headline">筆記</span>
            </v-card-title>

            <v-card-text>
              <v-container>
                <v-row>
                  <v-col cols="12" sm="6" md="6">
                    <v-text-field v-model="editedItem.time" label="日期" disabled type="date"></v-text-field>
                  </v-col>
                  <v-col cols="12" sm="6" md="6">
                    <v-text-field v-model="editedItem.timecode" label="時間(秒)" disabled></v-text-field>
                  </v-col>
                  <v-col cols="12" sm="12" md="12">
                    <v-textarea v-model="editedItem.note" label="筆記"></v-textarea>
                  </v-col>
                </v-row>
              </v-container>
            </v-card-text>

            <v-card-actions>
              <v-spacer></v-spacer>
              <v-btn color="error" text @click="closeDialog"> 取消 </v-btn>
              <v-btn color="success" text @click="editNote"> 儲存 </v-btn>
            </v-card-actions>
          </v-card>
        </v-dialog>
        <v-dialog v-model="dialogDelete" max-width="500px">
          <v-card>
            <v-card-title class="headline">要刪除這個筆記嗎?</v-card-title>
            <v-card-actions>
              <v-spacer></v-spacer>
              <v-btn color="success" text @click="closeDialog">取消</v-btn>
              <v-btn color="error" text @click="deleteNote">刪除</v-btn>
              <v-spacer></v-spacer>
            </v-card-actions>
          </v-card>
        </v-dialog>
        <v-dialog v-model="dateDialog" max-width="500px">
          <v-card>
            <v-card-title>
              <span class="headline">篩選日期</span>
            </v-card-title>
            <v-card-text>
              <v-container>
                <v-row>
                  <v-col cols="12">
                    <v-menu ref="menu1" v-model="dateMenu1" :close-on-content-click="false"
                      :return-value.sync="filterStartDate" transition="scale-transition" offset-y min-width="auto">
                      <template v-slot:activator="{ on, attrs }">
                        <v-text-field v-model="filterStartDate" label="開始日期" prepend-icon="mdi-calendar" readonly
                          v-bind="attrs" v-on="on"></v-text-field>
                      </template>
                      <v-date-picker v-model="filterStartDate" no-title scrollable :show-current="false"
                        :allowed-dates="allowedStartDates">
                        <v-spacer></v-spacer>
                        <v-btn text color="primary" @click="dateMenu1 = false">
                          Cancel
                        </v-btn>
                        <v-btn text color="primary" @click="$refs.menu1.save(filterStartDate)">
                          OK
                        </v-btn>
                      </v-date-picker>
                    </v-menu>
                  </v-col>
                </v-row>
                <v-row>
                  <v-col cols="12">
                    <v-menu ref="menu2" v-model="dateMenu2" :close-on-content-click="false"
                      :return-value.sync="filterEndDate" transition="scale-transition" offset-y min-width="auto">
                      <template v-slot:activator="{ on, attrs }">
                        <v-text-field v-model="filterEndDate" label="結束日期" prepend-icon="mdi-calendar" readonly
                          v-bind="attrs" v-on="on"></v-text-field>
                      </template>
                      <v-date-picker v-model="filterEndDate" no-title scrollable :show-current="false"
                        :allowed-dates="allowedEndDates">
                        <v-spacer></v-spacer>
                        <v-btn text color="primary" @click="dateMenu2 = false">
                          Cancel
                        </v-btn>
                        <v-btn text color="primary" @click="$refs.menu2.save(filterEndDate)">
                          OK
                        </v-btn>
                      </v-date-picker>
                    </v-menu>
                  </v-col>
                </v-row>
              </v-container>
            </v-card-text>
            <v-card-actions>
              <v-btn text color="orange" @click="dateReset"> 重設 </v-btn>
              <v-spacer></v-spacer>
              <v-btn text color="pink" @click="dateDialog = false">
                取消
              </v-btn>
              <v-btn color="success" @click="dateFilter"> 確定 </v-btn>
            </v-card-actions>
          </v-card>
        </v-dialog>
      </v-col>
      <v-col cols="12" lg="1"> </v-col>
    </v-row>
  </v-container>
</template>

<script>
import { mapGetters } from "vuex";
import {
  Cookie,
  DateFormat,
} from "../composition_api";

export default {
  data: () => ({
    years: "",
    filterText: "",
    pageLocate: "",
    totalCount: 0,
    skipCount: 0,
    recordPage: 1,
    pagination: 1,
    paginationTemp: 1,
    pageStart: 0,
    pageEnd: 0,
    pageLength: 0,
    pageData: [],
    startDate: "",
    endDate: "",
    filterStartDate: null,
    filterEndDate: null,
    dateMenu1: false,
    dateMenu2: false,
    dateDialog: false,
    loginItem: JSON.parse(sessionStorage.getItem("user")),
    email: "", //* 其實是帳號，建議改成 account
    pwd: "",
    tab: 0,
    dataList: [],
    id: null,
    name: null,
    date: null,
    videoname: null,
    video: [],
    editedItem: {
      date: "",
      time: "",
      note: "",
    },
    defaultItem: {
      date: "",
      time: "",
      note: "",
    },
    editedIndex: -1,
    editWindows: false,
    dialogDelete: false,
    stb_ip: null,
    courseName: null,
    videoFile: null,
    timeCode: null,
    historyDateTime: null,
    historyDateNoZero: null,
    historyDate: null,
    subjString: null,
    courseSeq: null,
    courseId: null,
    bdate: null,
    lessonHid: null,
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
    recrdRes: "",
    autoCheck: true,
    trialAccount: false,
    isTestAccount: false
  }),
  computed: {
    ...mapGetters({
      getValidated: "user/getValidated",
      getCourseList: "class/getCourseList",
      getRecords: "class/getRecords",
      getLodRecord: "class/getLodRecord",
      getFavours: "class/getFavours",
      getLodFavours: "class/getLodFavours",
      getUserNotes: "class/getUserNotes",
      getUserRating: "class/getUserRating",
      getUserEval: "class/getUserEval",
      getCRUDCourseNote: "class/getCRUDCourseNote",
      getUserQuizzes: "class/getUserQuizzes",
      getUserLodRating: "class/getUserLodRating",
      getLodQuizList: "class/getLodQuizList",
      getFileExchange: "class/getFileExchange",
    }),
    dateRangeText() {
      return this.dateRange.join(" ~ ");
    },
  },
  watch: {
    tab: function (data) {
      this.handleTabPage(data);
    },
    recordPage: function (data) {
      this.distrRecord(data);
    },
    pagination: function (data) {
      this.distrPage(data);
    },
    getValidated(data) {
      this.validated(data);
    },
    getCourseList(data) {
      this.handleReserved(data.Courses);
    },
    getRecords(data) {
      this.handleRecords(data);
    },
    getLodRecord(data) {
      this.handleRecords(data);
    },
    getUserQuizzes(data) {
      this.handleQuizzes(data);
    },
    getFavours(data) {
      this.handleFavours(data);
    },
    getUserNotes(data) {
      this.handleNotes(data);
    },
    getUserRating(data) {
      this.handleRating(data);
    },
    getUserLodRating(data) {
      this.handleRating(data);
    },
    getUserEval(data) {
      this.handleEval(data);
    },
    getCRUDCourseNote(data) {
      this.reLoadNotes(data);
    },
    getLodFavours(data) {
      this.handleLodFavs(data);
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

      this.email = this.loginItem.email;
      this.pwd = this.loginItem.pwd;
      this.username = this.loginItem.name;
      this.userHid = this.loginItem?.userHid;
      this.trialAccount = JSON.parse(this.loginItem?.trialAccount) || false;
      this.isTestAccount = JSON.parse(this.loginItem?.isTestAccount) || false;

      this.years = sessionStorage.getItem("years");

      let date = new Date();
      this.startDate =
        date.getFullYear() +
        "-" +
        DateFormat.checkTime(date.getMonth() + 1) +
        "-01";
      this.endDate = DateFormat.localtoISOdate(
        DateFormat.localDate(date, true)
      );

      this.tab = sessionStorage.getItem("userTabs")
        ? parseInt(sessionStorage.getItem("userTabs"))
        : 0;
      if (this.tab === 0) this.handleTabPage(this.tab);

      this.userValidate(); // 正式時要秀出來
    },
    rollBack() {
      // 恢復初始值
      this.skipCount = 0;
      this.dataList = [];
      this.pageData = [];
      this.recordPage = 1;
      this.pagination = 1;
      this.paginationTemp = 1;
      this.pageLength = 0;
      this.recrdRes = "";
    },
    userValidate() {
      // 驗證、通知產生預約課程資料 xml
      // console.log("User user validating.");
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
        // console.log("User user validated.");
        this.checkReserved();
      } else {
        // IP 位址未被認證
        this.$swal({
          title: "您無權限",
          icon: "error",

          timer: 1500,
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
        // console.log("User : 有預約喔! :)");
        if (!this.autoCheck) {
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
          showConfirmButton: true,
          allowOutsideClick: false,
        }).then((res) => {
          if (res.isConfirmed) {
            this.$emit("pageEvent", { loginData: "logout" }); //* 登出，正式時需秀出來
          }
        });
      }
    },
    handleTabPage(tab) {
      this.rollBack();
      switch (tab) {
        case 0:
          this.getRecordList();
          this.pageLocate = "record";
          break;
        case 1:
          this.getFavourList();
          this.pageLocate = "favour";
          break;
        case 2:
          this.getUserQuizzesList();
          this.pageLocate = "quizz";
          break;
        // case 3: // 暫時移除
        //   this.getNotesList();
        //   this.pageLocate = "note";
        //   break;
        case 3:
          this.getEvalList();
          this.pageLocate = "evaluation";
          break;
        case 4:
          this.getRatingList();
          this.pageLocate = "rating";
          break;
        default:
          break;
      }
      sessionStorage.setItem("userTabs", tab);
    },
    dateReset() {
      this.filterStartDate = null;
      this.filterEndDate = null;
    },
    dateFilter() {
      if (this.filterStartDate !== null && this.filterEndDate !== null) {
        this.rollBack();
        this.getRecordList();
        this.dateDialog = false;
      }
    },
    showFilter() {
      this.dateDialog = true;
      this.dateReset();
    },
    allowedStartDates(val) {
      if (this.filterEndDate) {
        let thisTIme = new Date(this.filterEndDate);
        let time = new Date(val);
        return time <= thisTIme;
      }
      return true;
    },
    allowedEndDates(val) {
      if (this.filterStartDate) {
        let thisTIme = new Date(this.filterStartDate);
        let time = new Date(val);
        return time >= thisTIme;
      }

      return true;
    },
    getRecordList() {
      // this.filterStartDate = "2021-11-22"; //* 測試
      // this.filterEndDate = "2021-11-23"; //* 測試

      this.filterStartDate = this.filterStartDate
        ? this.filterStartDate
        : this.startDate;

      this.filterEndDate = this.filterEndDate
        ? this.filterEndDate
        : this.endDate;

      const payload = {
        syntax: 2,
        account: this.email,
        start: this.filterStartDate,
        end: this.filterEndDate,
        years: this.years,
      };
      this.$store.dispatch("class/lodGetRecord", payload);
      // this.$store.dispatch("class/records", payload);
    },
    getUserQuizzesList() {
      const payload = {
        syntax: 2,
        account: this.email,
        years: this.years,
      };
      this.$store.dispatch("class/lodQuiz", payload);
      // this.$store.dispatch("class/userQuizzes");
    },
    getFavourList() {
      // this.$store.dispatch("class/favours");
      const payload = {
        syntax: 2,
        account: this.email,
        years: this.years,
      };
      this.$store.dispatch("class/lodFavours", payload);
    },
    getNotesList() {
      this.$store.dispatch("class/userNotes");
    },
    getRatingList() {
      const payload = {
        syntax: 2,
        account: this.email,
        type: "rating",
        years: this.years,
      };
      this.$store.dispatch("class/userLodRating", payload);
      // this.$store.dispatch("class/userRating", "rating");
    },
    getEvalList() {
      const payload = {
        syntax: 2,
        account: this.email,
        type: "evaluation",
        years: this.years,
      };
      this.$store.dispatch("class/userLodRating", payload);
      // this.$store.dispatch("class/userEval", "evaluation");
    },
    distrRecord() {
      // 看課紀錄分配分頁資料 5列一頁
      let rows = 5;
      rows = this.dataList.length >= rows ? rows : this.dataList.length;
      let minusRes = this.recordPage - this.paginationTemp; // 當前頁碼減上次頁碼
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
      // this.closeLoading();

      // console.log(this.dataList);
      // console.log(this.pageStart, this.pageEnd);
      // console.log(this.dataList);
      // console.log(this.dataList.slice(this.pageStart, this.pageEnd).length); // pageEnd 指的是索引之前且不含此索引之元素

      //array index =>  page 1:  index 0~4 、 page 2: index 5~9 、 page 3 : index 10~14 ...
      // 陣列長度小於 total_count 可提取資料
      // if (
      //   this.dataList.slice(this.pageStart, this.pageEnd).length < rows &&
      //   this.dataList.length < this.totalCount
      // ) {
      //   this.getRecordList();
      //   // 若小於 5 筆則補資料、索引減回去
      //   this.pageStart -= rows * times;
      //   this.pageEnd -= rows * times;
      // }

      this.paginationTemp = this.recordPage; // 記住頁碼

      this.pageData = this.dataList.slice(this.pageStart, this.pageEnd);

      this.pageLength = Math.ceil(this.totalCount / rows);

      this.pageLength = isNaN(this.pageLength) ? 0 : this.pageLength;

      // 關閉 loading

      // * 測試
      // console.log(
      //   "skipcount:",
      //   this.skipCount,
      //   "minusRes:",
      //   minusRes,
      //   "paginationTemp:",
      //   this.paginationTemp,
      //   "recordPage:",
      //   this.recordPage,
      //   "pageStart:",
      //   this.pageStart,
      //   "pageEnd:",
      //   this.pageEnd
      // );
      // console.log(this.pageData);
    },
    distrPage() {
      if (this.dataList === undefined) this.dataList = []; //修正 undefined 值

      // 分配分頁資料 5列一頁
      let rows = this.dataList.length >= 5 ? 5 : this.dataList.length;
      let minusRes = this.pagination - this.paginationTemp; // 當前頁碼減上次頁碼
      // console.log(minusRes);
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

      // page 1: array 0~4 、 page 2: array 5~9
      this.pageData = this.dataList.slice(this.pageStart, this.pageEnd);

      this.pageLength = Math.ceil(this.dataList.length / rows);

      this.pageLength = isNaN(this.pageLength) ? 0 : this.pageLength;

      this.paginationTemp = this.pagination;

      this.dateDialog = false;

      // console.log(this.pageData);

      // this.closeLoading();
    },
    handleRecords(data) {
      this.dataList = data.list;
      if (!this.dataList) {
        // 若無資料則關閉 loading
        this.filterText = "尚無任何紀錄";
        // this.closeLoading();
      } else {
        this.totalCount =
          this.dataList[0].total_count !== undefined
            ? this.dataList[0].total_count
            : 0;
        this.filterText = `${this.filterStartDate} ~ ${this.filterEndDate} 共 ${this.totalCount} 筆紀錄`;
        if (this.totalCount) this.distrRecord();
        // else this.closeLoading();
      }
    },
    handleFavours(data) {
      this.dataList = this.objToArr(data);
      if (!this.dataList?.length) {
        this.recrdRes = "無任何收藏...";
      }
      this.distrPage();
    },
    handleLodFavs(data) {
      this.dataList = data.list;
      if (!this.dataList?.length) {
        this.recrdRes = "無任何收藏...";
      }
      this.distrPage();
    },
    handleNotes(data) {
      this.dataList = data;
      if (!this.dataList?.length) {
        this.recrdRes = "無任何筆記...";
      }
      this.distrPage();
    },
    handleQuizzes(data) {
      this.dataList = data.list;
      if (this.dataList === undefined) {
        this.recrdRes = "無任何紀錄...";
      }
      this.distrPage();
    },
    handleRating(data) {
      // this.dataList = this.objToArr(data);
      this.dataList = data.list;
      if (!this.dataList?.length) {
        this.recrdRes = "無任何資料...";
      }
      this.distrPage();
    },
    handleEval(data) {
      // this.dataList = this.objToArr(data);
      this.dataList = data.list;
      if (!this.dataList?.length) {
        this.recrdRes = "無任何評價...";
      }
      this.distrPage();
    },
    objToArr(data) {
      let arr = [];
      Object.keys(data).forEach((key) => {
        arr.push(data[key]);
      });
      return arr;
    },
    checkVideo(
      fullName,
      courseSeq,
      subjectString,
      courId,
      code,
      title,
      timecode,
      duration,
      updated_at
    ) {
      // console.log(
      //   fullName,
      //   courseSeq,
      //   subjectString,
      //   courId,
      //   code,
      //   title,
      //   timecode,
      //   updated_at
      // );
      this.loading(false);
      this.fullName = fullName.replace(new RegExp(/\s+/, "gi"), ";"); // 以分號取代空格(寫進資料庫後API回傳時會再轉回空格)
      this.courseSeq = courseSeq;
      this.subjString = subjectString;
      this.courseName = title;
      this.courseId = courId; // 課程代碼
      this.videoFile = code; // 影片編碼
      this.timeCode = timecode; //觀看進度
      this.lesson_duration = duration; // 課程總長
      this.historyDateTime = updated_at;
      this.autoCheck = false; // 使用者點看課
      this.checkReserved(); // 檢查預約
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
      this.VideoFileExchange(); // open course video via browser
      this.closeLoading();
    },
    VideoFileExchange() {
      // 智基舊E化編碼轉新編碼
      this.$store.dispatch("class/videoFileExchange", {
        old_code: this.videoFile,
      });
    },
    handleFileExchange(data) {
      this.summary = '課程說明'; // 暫時使用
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
        name: this.courseName,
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

      console.log('user params', params);

      window.LinkUrl.openCourseVideo(params);
      this.loading();
    },
    editDialog(item) {
      this.editedItem = Object.assign({}, item);
      const date = new Date(item.time);
      this.editedItem.time =
        date.getFullYear() + "-" + (date.getMonth() + 1) + "-" + date.getDate();
      this.editWindows = true;
    },
    deleteDialog(item) {
      this.editedItem = item;
      this.dialogDelete = true;
    },
    closeDialog() {
      this.editWindows = false;
      this.dialogDelete = false;
      this.$nextTick(() => {
        this.editedItem = Object.assign({}, this.defaultItem);
      });
    },
    editNote() {
      // 筆記:編輯
      const data = {
        data: {
          hid: this.editedItem.hid,
          content: this.editedItem.note,
        },
      };
      this.$store.dispatch("class/editCourseNote", data);
    },
    deleteNote() {
      // 筆記:刪除
      const data = {
        data: {
          hid: this.editedItem.hid,
        },
      };
      this.$store.dispatch("class/deleteCourseNote", data);
    },
    reLoadNotes() {
      this.getNotesList();
      this.$swal({
        icon: "success",
        timer: 1500,
        showConfirmButton: false,
      });
    },
    formatTime(secs) {
      let hr = Math.floor(secs / 3600);
      let min = Math.floor((secs - hr * 3600) / 60);
      let sec = parseInt(secs - hr * 3600 - min * 60);
      let time = "";
      if (hr > 0) {
        time = hr + "小時";
      }
      if (min > 0) {
        time += min + "分";
      }
      if (sec > 0) {
        time += sec + "秒";
      }
      if (!time) time = secs - hr * 3600 - min * 60 + "秒";
      return time;
    },
    formatSecond(secs) {
      let hr = Math.floor(secs / 3600);
      let min = Math.floor((secs - hr * 3600) / 60);
      let sec = parseInt(secs - hr * 3600 - min * 60);

      if (hr < 10) {
        hr = "0" + hr;
      }
      if (min < 10) {
        min = "0" + min;
      }
      if (sec < 10) {
        sec = "0" + sec;
      }
      return hr + ":" + min + ":" + sec;
    },
    formatDate(dateTime) {
      let date = new Date(dateTime);
      return (
        date.getFullYear() +
        "-" +
        (date.getMonth() + 1) +
        "-" +
        date.getDate() +
        " " +
        date.getHours() +
        ":" +
        date.getMinutes()
      );
    },
    goback() {
      this.$router.go(-1);
    },
    loading(isDelay) {
      this.$eventBus.$emit("loading", isDelay); // 發出 loading 需求
    },
    closeLoading() {
      this.$eventBus.$emit("loadClose"); // 發出關閉 loading
    },
  },
  mounted() {
    // this.$eventBus.$on("checkReserved", () => {
    //   console.log("User 自動檢查");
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
    next();
    return [from, to];
  },
};
</script>
