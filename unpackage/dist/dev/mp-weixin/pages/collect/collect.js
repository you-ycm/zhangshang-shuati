"use strict";
const common_vendor = require("../../common/vendor.js");
const TopicItem = () => "../../components/TopicItem/TopicItem.js";
const _sfc_main = {
  components: {
    TopicItem
  },
  data() {
    return {
      arr: [{
        question: "题目1",
        name: "html",
        text: "js是什么",
        _id: 1
      }, {
        question: "题目2",
        text: "什么情况下出现变量声明提升",
        _id: 2
      }, {
        question: "题目3",
        name: "vue",
        text: "dom操作有哪些",
        _id: 3
      }]
    };
  }
};
if (!Array) {
  const _component_topic_item = common_vendor.resolveComponent("topic-item");
  _component_topic_item();
}
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return {
    a: common_vendor.p({
      data: $data.arr
    })
  };
}
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/collect/collect.js.map
