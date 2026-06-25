"use strict";
const common_vendor = require("../../common/vendor.js");
const db = common_vendor._r.database();
const scoresCollection = db.collection("tt_scores");
const _sfc_main = {
  data() {
    return {
      isShow: false,
      time2: "00:00:00",
      seconds: 0,
      status: 1,
      // 设置 “开始考试” “考试中” “考试结束”
      examInfo: {
        user: "",
        account: ""
      },
      arr: [],
      isStart: false,
      //  倒计时函数
      t: null,
      isTip: true
    };
  },
  methods: {
    closeMaskFn() {
      this.isShow = false;
    },
    showMaskFn() {
      this.isShow = true;
    },
    //  点击开始考试
    examStartFn() {
      this.isStart = true;
      this.status = 2;
      this.downTimeFn();
    },
    downTimeFn() {
      if (this.t != null) {
        clearInterval(this.t);
      }
      this.time2 = this.formatime(this.seconds);
      this.t = setInterval(() => {
        this.seconds--;
        if (this.seconds <= 30 && this.isTip) {
          this.isTip = false;
          common_vendor.index.showToast({
            title: "还有30s结束考试",
            icon: "none"
          });
          common_vendor.index.showToast({
            title: "抓紧提交试卷",
            icon: "none"
          });
        }
        if (this.seconds < 0) {
          clearInterval(this.t);
          this.isStart = false;
          this.status = 3;
          common_vendor.index.showToast({
            title: "考试结束",
            icon: "none"
          });
          return false;
        }
        this.time2 = this.formatime(this.seconds);
      }, 1e3);
    },
    formatime() {
      let h = 0, m = 0, s = 0;
      h = Math.floor(this.seconds / 3600);
      m = Math.floor(this.seconds % 3600 / 60);
      s = Math.floor(this.seconds % 60);
      h = h < 10 ? "0" + h : h;
      m = m < 10 ? "0" + m : m;
      s = s < 10 ? "0" + s : s;
      return `${h}:${m}:${s}`;
    },
    //  编写方法选择答案
    //  i 第几道题目
    //  j 第几个选项
    chooseAnswerFn(i, j, text) {
      if (!this.isStart) {
        common_vendor.index.showToast({
          title: "尚未开始考试",
          icon: "none"
        });
        return false;
      }
      if (this.arr[i] && this.arr[i].type == "a") {
        this.arr[i].done = true;
        this.arr[i].options.forEach((opt) => {
          opt.checked = false;
        });
        this.arr[i].options[j].checked = true;
        let v1 = text.slice(0, 1);
        this.arr[i].myAnswer = v1;
      }
      if (this.arr[i] && this.arr[i].type == "b") {
        this.arr[i].done = true;
        this.arr[i].options.forEach((opt) => {
          opt.checked = false;
        });
        this.arr[i].options[j].checked = true;
        let v1 = text.slice(0, 1);
        this.arr[i].myAnswer = v1;
      }
    },
    //  编写函数获取试卷信息
    async getExamDetailFn(_id) {
      common_vendor.index.showLoading({
        title: "加载题目中..."
      });
      let that = this;
      await common_vendor._r.callFunction({
        name: "exam",
        data: {
          _id
        }
      }).then(
        (resData) => {
          common_vendor.index.__f__("log", "at pages/exam/exam.vue:214", resData);
          if (resData.result && resData.result.data) {
            if (resData.result.data[0].topics) {
              let topics = resData.result.data[0].topics;
              let arr2 = topics.map((item) => {
                item.myAnswer = "";
                return item;
              });
              that.arr = arr2;
              that.seconds = resData.result.data[0].time * 60 * 60;
              let obj3 = resData.result.data[0];
              that.examInfo = {
                // _id: xxx
                paper: obj3.paper,
                name: obj3.name,
                text: obj3.text,
                //_id:  obj3._id,
                src: obj3.src,
                info: obj3.info,
                total: obj3.total,
                passline: obj3.passline,
                time: obj3.time,
                account: obj3.account
              };
            }
          }
        }
      ).catch((err) => {
        common_vendor.index.__f__("log", "at pages/exam/exam.vue:249", err);
        common_vendor.index.hideLoading();
      });
      common_vendor.index.hideLoading();
    },
    //  提交试卷
    async jumpToResultFn() {
      let allTopics = this.arr;
      let score = 0;
      allTopics.forEach((item, index) => {
        if (item.myAnswer == item.answer) {
          score += item.value - 0;
        }
      });
      let info = common_vendor.index.getStorageSync("INFO");
      let account = info.account;
      let user = info.user;
      common_vendor.index.__f__("log", "at pages/exam/exam.vue:269", {
        account,
        user
      });
      this.examInfo.score = score;
      this.examInfo.topics = allTopics;
      this.examInfo.account = account;
      this.examInfo.isPass = score >= this.examInfo.passline ? "及格" : "不及格";
      common_vendor.index.__f__("log", "at pages/exam/exam.vue:277", "用户的得分:", this.examInfo);
      common_vendor.index.showLoading({
        title: "正在统计分数"
      });
      await scoresCollection.add(this.examInfo).then(
        (resData) => {
          common_vendor.index.__f__("log", "at pages/exam/exam.vue:284", "成绩ID:", resData);
          if (resData.result && resData.result.id) {
            setTimeout(() => {
              common_vendor.index.redirectTo({
                url: `/pages/result/result?_id=${resData.result.id}`
              });
            }, 500);
          } else {
            common_vendor.index.showToast({
              title: "统计分数失败",
              icon: "none"
            });
          }
        }
      ).catch((err) => {
        common_vendor.index.__f__("log", "at pages/exam/exam.vue:302", err);
        common_vendor.index.hideLoading();
      });
      common_vendor.index.hideLoading();
    },
    confirmFn() {
      common_vendor.index.__f__("log", "at pages/exam/exam.vue:309", "test", this.isStart);
      let that = this;
      if (!this.isStart) {
        common_vendor.index.showToast({
          title: "尚未开始考试",
          icon: "none",
          mask: true
        });
        return false;
      }
      if (this.status == 3) {
        common_vendor.index.showToast({
          title: "考试结束了",
          icon: "none",
          mask: true
        });
        return false;
      }
      common_vendor.index.showModal({
        title: "温馨提示",
        content: "您要提交试卷了吗",
        success() {
          that.jumpToResultFn();
        }
      });
    }
  },
  onLoad(options) {
    if (options._id) {
      let _id = options._id;
      this.getExamDetailFn(_id);
    }
  }
};
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return common_vendor.e({
    a: $data.status == 1
  }, $data.status == 1 ? {} : {}, {
    b: $data.status == 2
  }, $data.status == 2 ? {} : {}, {
    c: $data.status == 3
  }, $data.status == 3 ? {} : {}, {
    d: common_vendor.o((...args) => $options.examStartFn && $options.examStartFn(...args), "84"),
    e: common_vendor.t($data.time2),
    f: common_vendor.f($data.arr, (item, index, i0) => {
      return common_vendor.e({
        a: item.type == "a"
      }, item.type == "a" ? {
        b: common_vendor.t(index + 1),
        c: common_vendor.t(item.question),
        d: common_vendor.f(item.options, (opt, count, i1) => {
          return {
            a: common_vendor.t(opt.text),
            b: opt._id,
            c: common_vendor.n(opt.checked ? "active" : ""),
            d: common_vendor.o(($event) => $options.chooseAnswerFn(index, count, opt.text), opt._id)
          };
        })
      } : {}, {
        e: item.type == "b"
      }, item.type == "b" ? {
        f: common_vendor.t(index + 1),
        g: common_vendor.t(item.question),
        h: common_vendor.f(item.options, (opt, count, i1) => {
          return {
            a: common_vendor.t(opt.text),
            b: opt._id,
            c: common_vendor.n(opt.checked ? "active" : ""),
            d: common_vendor.o(($event) => $options.chooseAnswerFn(index, count, opt.text), opt._id)
          };
        })
      } : {}, {
        i: item.type == "c"
      }, item.type == "c" ? {
        j: common_vendor.t(index + 1),
        k: common_vendor.t(item.question),
        l: item.myAnswer,
        m: common_vendor.o(($event) => item.myAnswer = $event.detail.value, index)
      } : {}, {
        n: item.type == "d"
      }, item.type == "d" ? {
        o: common_vendor.t(index + 1),
        p: common_vendor.t(item.question),
        q: item.myAnswer,
        r: common_vendor.o(($event) => item.myAnswer = $event.detail.value, index)
      } : {}, {
        s: index
      });
    }),
    g: common_vendor.o((...args) => $options.showMaskFn && $options.showMaskFn(...args), "dc"),
    h: $data.isShow
  }, $data.isShow ? {
    i: common_vendor.f($data.arr, (item, index, i0) => {
      return {
        a: common_vendor.t(index + 1),
        b: item._id,
        c: common_vendor.n(item.done || item.myAnswer != "" ? "active" : "")
      };
    }),
    j: common_vendor.o((...args) => $options.closeMaskFn && $options.closeMaskFn(...args), "fc"),
    k: common_vendor.o((...args) => $options.confirmFn && $options.confirmFn(...args), "76")
  } : {});
}
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/exam/exam.js.map
