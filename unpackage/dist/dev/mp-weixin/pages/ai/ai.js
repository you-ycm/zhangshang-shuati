"use strict";
const common_vendor = require("../../common/vendor.js");
const _sfc_main = {
  data() {
    return {
      targetId: "",
      message: "",
      arr: [
        {
          role: "mine",
          text: "我说的话",
          _id: 12
        },
        {
          role: "chatbot",
          text: "ai说的话",
          _id: 13
        },
        {
          role: "chatbot",
          text: "ai说的话",
          _id: 131
        },
        {
          role: "chatbot",
          text: "ai说的话",
          _id: 132
        },
        {
          role: "chatbot",
          text: "ai说的话",
          _id: 133
        },
        {
          role: "chatbot",
          text: "ai说的话",
          _id: 134
        },
        {
          role: "chatbot",
          text: "ai说的话",
          _id: 136
        },
        {
          role: "chatbot",
          text: "ai说的话",
          _id: 135
        },
        {
          role: "chatbot",
          text: "ai说的话",
          _id: 1361
        },
        {
          role: "chatbot",
          text: "ai说的话",
          _id: 1352
        },
        {
          role: "chatbot",
          text: "ai说的话",
          _id: 1363
        },
        {
          role: "chatbot",
          text: "ai说的话",
          _id: 13556
        }
      ]
    };
  }
};
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return {
    a: common_vendor.f($data.arr, (opt, index, i0) => {
      return common_vendor.e({
        a: opt.role == "chatbot"
      }, opt.role == "chatbot" ? {
        b: common_vendor.t(opt.text)
      } : {
        c: common_vendor.t(opt.text)
      }, {
        d: opt._id,
        e: opt._id
      });
    }),
    b: $data.targetId,
    c: $data.message,
    d: common_vendor.o(($event) => $data.message = $event.detail.value, "64")
  };
}
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/ai/ai.js.map
