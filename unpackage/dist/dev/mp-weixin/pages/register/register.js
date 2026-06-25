"use strict";
const common_vendor = require("../../common/vendor.js");
const db = common_vendor._r.database();
const captchasCollection = db.collection("tt_captchas");
const _sfc_main = {
  data() {
    return {
      tipText: "点击发送验证码",
      // 点击发生邮箱验证码
      delay: null,
      isSend: true,
      user: "",
      account: "",
      password: "",
      password2: "",
      codeNum: ""
    };
  },
  methods: {
    async sendMailFn() {
      if (!/\w+@qq\.com/.test(this.account)) {
        common_vendor.index.showToast({
          title: "请输入邮箱格式的账号",
          icon: "none"
        });
        return false;
      }
      if (this.delay != null) {
        common_vendor.index.showToast({
          title: "验证码已发送",
          icon: "none"
        });
        return false;
      }
      if (this.isSend) {
        this.isSend = false;
        let that = this;
        await common_vendor._r.callFunction({
          name: "mailqq",
          data: {
            email: that.account
          }
        }).then(
          (resData) => {
            common_vendor.index.__f__("log", "at pages/register/register.vue:82", 111, resData);
            this.tipText = "已发送，60s重新发";
          }
        ).catch((err) => {
          common_vendor.index.__f__("log", "at pages/register/register.vue:86", 222, err);
        });
      }
      this.delay = setTimeout(() => {
        this.isSend = true;
        this.tipText = "点击发送验证码";
        this.delay = null;
        captchasCollection.where({
          email: this.account,
          codeNum: this.codeNum
        }).remove();
      }, 60 * 1e3);
    },
    // 编写注册的方法
    async registerFn() {
      if (this.codeNum == "" || this.user == "" || this.account == "" || this.password == "" || this.password2 == "") {
        common_vendor.index.showToast({
          title: "输入框不能为空",
          icon: "none"
        });
        return false;
      }
      if (!/\w+@qq\.com/.test(this.account)) {
        common_vendor.index.showToast({
          title: "请输入邮箱格式的账号",
          icon: "none"
        });
        return false;
      }
      if (this.password != this.password2) {
        common_vendor.index.showToast({
          title: "两次输入的密码不一致",
          icon: "none"
        });
        return false;
      }
      let res = await captchasCollection.where({
        email: this.account,
        codeNum: this.codeNum
      }).get();
      common_vendor.index.__f__("log", "at pages/register/register.vue:135", "验证的结果:", res);
      if (res.result.data && res.result.data.length == 0) {
        common_vendor.index.showToast({
          title: "验证码错误",
          icon: "none"
        });
        return false;
      }
      await common_vendor._r.callFunction({
        name: "register",
        data: {
          account: this.account,
          user: this.user,
          password: this.password
        }
      }).then(
        (resData) => {
          common_vendor.index.__f__("log", "at pages/register/register.vue:157", resData);
          if (resData.result.code == 200) {
            common_vendor.index.showModal({
              title: "注册成功",
              content: "是否跳转登录",
              success() {
                common_vendor.index.navigateTo({
                  url: "/pages/login/login"
                });
              }
            });
          } else {
            common_vendor.index.showToast({
              title: resData.result.msg,
              icon: "none"
            });
          }
        }
      ).catch((err) => {
        common_vendor.index.__f__("log", "at pages/register/register.vue:180", err);
      });
    }
  }
};
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return {
    a: $data.account,
    b: common_vendor.o(($event) => $data.account = $event.detail.value, "05"),
    c: $data.user,
    d: common_vendor.o(($event) => $data.user = $event.detail.value, "5e"),
    e: $data.password,
    f: common_vendor.o(($event) => $data.password = $event.detail.value, "25"),
    g: $data.password2,
    h: common_vendor.o(($event) => $data.password2 = $event.detail.value, "6c"),
    i: $data.codeNum,
    j: common_vendor.o(($event) => $data.codeNum = $event.detail.value, "36"),
    k: common_vendor.t($data.tipText),
    l: common_vendor.o((...args) => $options.sendMailFn && $options.sendMailFn(...args), "7b"),
    m: common_vendor.o((...args) => $options.registerFn && $options.registerFn(...args), "38")
  };
}
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/register/register.js.map
