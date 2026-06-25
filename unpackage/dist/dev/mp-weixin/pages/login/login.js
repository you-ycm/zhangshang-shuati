"use strict";
const common_vendor = require("../../common/vendor.js");
const _sfc_main = {
  data() {
    return {
      account: "",
      password: ""
    };
  },
  methods: {
    async loginFn() {
      if (this.account == "" || this.password == "") {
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
      await common_vendor._r.callFunction({
        name: "login",
        data: {
          account: this.account,
          password: this.password
        }
      }).then(
        (resData) => {
          common_vendor.index.__f__("log", "at pages/login/login.vue:57", resData);
          if (resData.result.code == 200) {
            common_vendor.index.showToast({
              title: "登录成功"
            });
            common_vendor.index.setStorageSync("INFO", resData.result.info);
            setTimeout(() => {
              common_vendor.index.switchTab({
                url: "/pages/mine/mine"
              });
            }, 300);
          } else {
            common_vendor.index.showToast({
              title: "登录失败",
              icon: "error"
            });
          }
        }
      ).catch(
        (err) => {
          common_vendor.index.__f__("log", "at pages/login/login.vue:81", err);
        }
      );
    }
  },
  onLoad(options) {
  }
};
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return {
    a: $data.account,
    b: common_vendor.o(($event) => $data.account = $event.detail.value, "05"),
    c: $data.password,
    d: common_vendor.o(($event) => $data.password = $event.detail.value, "f3"),
    e: common_vendor.o((...args) => $options.loginFn && $options.loginFn(...args), "61")
  };
}
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/login/login.js.map
