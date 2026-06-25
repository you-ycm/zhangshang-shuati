"use strict";
Object.defineProperty(exports, Symbol.toStringTag, { value: "Module" });
const common_vendor = require("./common/vendor.js");
if (!Math) {
  "./pages/index/index.js";
  "./pages/search/search.js";
  "./pages/mine/mine.js";
  "./components/components.js";
  "./pages/detail/detail.js";
  "./pages/cate/cate.js";
  "./pages/paperlist/paperlist.js";
  "./pages/topiclist/topiclist.js";
  "./pages/paper/paper.js";
  "./pages/exam/exam.js";
  "./pages/result/result.js";
  "./pages/examlist/examlist.js";
  "./pages/collect/collect.js";
  "./pages/login/login.js";
  "./pages/register/register.js";
  "./pages/resume/resume.js";
  "./pages/ai/ai.js";
}
const _sfc_main = {
  onLaunch: function() {
    common_vendor.index.__f__("log", "at App.vue:4", "App Launch");
  },
  onShow: function() {
    common_vendor.index.__f__("log", "at App.vue:7", "App Show");
  },
  onHide: function() {
    common_vendor.index.__f__("log", "at App.vue:10", "App Hide");
  }
};
function createApp() {
  const app = common_vendor.createSSRApp(_sfc_main);
  return {
    app
  };
}
createApp().app.mount("#app");
exports.createApp = createApp;
//# sourceMappingURL=../.sourcemap/mp-weixin/app.js.map
