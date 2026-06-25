"use strict";
const common_vendor = require("../../common/vendor.js");
const __default__ = {
  name: "TopicItem",
  data() {
    return {};
  }
};
const _sfc_main = /* @__PURE__ */ Object.assign(__default__, {
  props: ["data"],
  setup(__props) {
    return (_ctx, _cache) => {
      return {
        a: common_vendor.f(__props.data, (item, index, i0) => {
          return {
            a: common_vendor.t(index + 1),
            b: common_vendor.t(item.question),
            c: common_vendor.t(item.name),
            d: common_vendor.t(item.text),
            e: item._id,
            f: `../detail/detail?_id=${item._id}`
          };
        })
      };
    };
  }
});
wx.createComponent(_sfc_main);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/components/TopicItem/TopicItem.js.map
