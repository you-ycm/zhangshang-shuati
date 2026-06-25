"use strict";
const common_vendor = require("../../common/vendor.js");
const _sfc_main = {
  data() {
    return {
      user: "",
      // ← 已修改
      account: "",
      datetime: "",
      isLogined: false,
      // 直接用控制台复制的 HTTPS 地址（替换成你自己的）
      imgUrl: "https://mp-3fcea92b-764e-4793-894a-c836156b6f79.cdn.bspapp.com/users/1@1x.png"
    };
  },
  methods: {
    // 获取用户信息
    getUserInfoFn() {
      let info = common_vendor.index.getStorageSync("INFO");
      if (info) {
        this.isLogined = true;
        this.account = info.account;
        this.user = info.user;
        this.imgUrl = info.imgUrl;
        const date = /* @__PURE__ */ new Date();
        date.setTime(info.createAt);
        let d = date.toLocaleDateString();
        let t = date.toLocaleTimeString();
        this.datetime = d + " " + t;
      }
    },
    // 退出 删除本地储存
    logoutFn() {
      let that = this;
      common_vendor.index.showModal({
        title: "提示",
        content: "您要退出登录吗",
        success() {
          that.isLogined = false;
          common_vendor.index.removeStorageSync("INFO");
          that.user = "";
          that.imgUrl = "https://mp-105a9ff5-2971-4ac1-982f-bbf78b5e8229.cdn.bspapp.com/users/i-mine.png";
          that.datetime = "";
          that.account = "";
        }
      });
    }
  },
  onLoad() {
    this.getUserInfoFn();
  },
  onShow() {
    this.getUserInfoFn();
  }
};
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return common_vendor.e({
    a: $data.imgUrl,
    b: common_vendor.o((...args) => _ctx.onImageError && _ctx.onImageError(...args), "38"),
    c: $data.isLogined
  }, $data.isLogined ? {
    d: common_vendor.t($data.user),
    e: common_vendor.t($data.account),
    f: common_vendor.t($data.datetime)
  } : {}, {
    g: common_vendor.o(($event) => _ctx.handleClick("favorite"), "a1"),
    h: common_vendor.o(($event) => _ctx.handleClick("sign"), "63"),
    i: common_vendor.o(($event) => _ctx.handleClick("edit"), "ce"),
    j: common_vendor.o(($event) => _ctx.handleClick("exam"), "e9"),
    k: common_vendor.o(($event) => _ctx.handleClick("contact"), "95"),
    l: common_vendor.o(($event) => _ctx.handleClick("disclaimer"), "05"),
    m: common_vendor.o((...args) => _ctx.clearCache && _ctx.clearCache(...args), "85"),
    n: common_vendor.o((...args) => $options.logoutFn && $options.logoutFn(...args), "c8")
  });
}
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/mine/mine.js.map
