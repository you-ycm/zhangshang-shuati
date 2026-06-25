"use strict";
const common_vendor = require("../../common/vendor.js");
const _sfc_main = {
  data() {
    return {
      arr: [{
        "_id": "1",
        "name": "HTMLCSS",
        "time": "00:00:00",
        "score": 100,
        "datetime": "2025-11-07"
      }, {
        "_id": "2",
        "name": "JavaScript",
        "time": "00:00:00",
        "score": 100,
        "datetime": "2025-11-07"
      }]
    };
  }
};
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return {
    a: common_vendor.f($data.arr, (item, k0, i0) => {
      return {
        a: common_vendor.t(item.name),
        b: common_vendor.t(item.time),
        c: common_vendor.t(item.score),
        d: common_vendor.t(item.datetime),
        e: item._id
      };
    })
  };
}
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/examlist/examlist.js.map
