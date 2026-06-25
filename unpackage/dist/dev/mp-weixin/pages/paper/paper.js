"use strict";
const common_vendor = require("../../common/vendor.js");
const _sfc_main = {
  data() {
    return {
      paperInfo: {
        paper: "",
        //试卷名称
        a: 0,
        b: 0,
        c: 0,
        d: 0,
        total: 0,
        //总分
        passline: 0,
        //及格线
        time: 0,
        //时长
        _id: ""
        //试卷唯一的标记
      }
    };
  },
  methods: {
    async getPaperInfoFn(name, _id) {
      common_vendor.index.showLoading({
        title: "加载试卷信息"
      });
      let that = this;
      await common_vendor._r.callFunction({
        name: "paper",
        data: {
          name
        }
      }).then(
        (resData) => {
          if (resData.result && resData.result.data) {
            let data = resData.result.data;
            if (data.length != 0) {
              let obj = data.find((item) => item._id == _id);
              that.paperInfo.paper = obj.paper;
              that.paperInfo.total = obj.total;
              that.paperInfo.passline = obj.passline;
              that.paperInfo.time = obj.time;
              that.paperInfo._id = obj._id;
              let topics = obj.topics;
              let a = 0, b = 0, c = 0, d = 0;
              for (let i = 0; i < topics.length; i++) {
                if (topics[i].type == "a") {
                  a += 1;
                }
                if (topics[i].type == "b") {
                  b += 1;
                }
                if (topics[i].type == "c") {
                  c += 1;
                }
                if (topics[i].type == "d") {
                  d += 1;
                }
              }
              that.paperInfo.a = a;
              that.paperInfo.b = b;
              that.paperInfo.c = c;
              that.paperInfo.d = d;
            }
          }
        }
      ).catch((err) => {
        common_vendor.index.__f__("log", "at pages/paper/paper.vue:88", err);
        common_vendor.index.hideLoading();
      });
      common_vendor.index.hideLoading();
    },
    jumpToExamFn() {
      if (this.paperInfo._id) {
        common_vendor.index.redirectTo({
          url: `/pages/exam/exam?__id=${this.paperInfo.__id}`
        });
      } else {
        common_vendor.index.showToast({
          title: "试卷尚未获取",
          icon: "none"
        });
      }
    }
  },
  onLoad(options) {
    if (options._id) {
      let _id = options._id;
      let name = options.name;
      this.getPaperInfoFn(name, _id);
    }
  }
};
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return {
    a: common_vendor.t($data.paperInfo.paper),
    b: common_vendor.t($data.paperInfo.a),
    c: common_vendor.t($data.paperInfo.b),
    d: common_vendor.t($data.paperInfo.c),
    e: common_vendor.t($data.paperInfo.d),
    f: common_vendor.t($data.paperInfo.total),
    g: common_vendor.t($data.paperInfo.passline),
    h: common_vendor.t($data.paperInfo.time),
    i: common_vendor.o((...args) => $options.jumpToExamFn && $options.jumpToExamFn(...args), "3d")
  };
}
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/paper/paper.js.map
