"use strict";
const common_vendor = require("../../common/vendor.js");
const _sfc_main = {
  data() {
    return {
      num: 0,
      cates: [],
      papers: []
      //试卷列表数组
    };
  },
  methods: {
    async getCategoryFn() {
      let that = this;
      common_vendor.index.showLoading({
        title: "正在加载..."
      });
      await common_vendor._r.callFunction({
        name: "category"
      }).then(
        (resData) => {
          if (resData.result && resData.result.data) {
            let data = resData.result.data;
            that.cates = data;
            if (data.length != 0) {
              that.getPapersFn(data[0].name);
            }
          }
        }
      ).catch((err) => common_vendor.index.__f__("log", "at pages/paperlist/paperlist.vue:55", err));
      common_vendor.index.hideLoading();
    },
    // 处理试卷列表
    async getPapersFn(name) {
      let that = this;
      common_vendor._r.callFunction({
        name: "paper",
        data: {
          name
        }
      }).then(
        (resData) => {
          common_vendor.index.__f__("log", "at pages/paperlist/paperlist.vue:69", resData.result);
          if (resData.result && resData.result.data) {
            that.papers = resData.result.data;
          }
        }
      ).catch((err) => common_vendor.index.__f__("log", "at pages/paperlist/paperlist.vue:74", err));
    },
    chooseCateFn(name, index) {
      this.num = index;
      if (name) {
        this.getPapersFn(name);
      }
    }
  },
  onLoad(options) {
    this.getCategoryFn();
  }
};
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return {
    a: common_vendor.f($data.cates, (item, index, i0) => {
      return {
        a: common_vendor.t(item.name),
        b: common_vendor.o(($event) => $options.chooseCateFn(item.name, index), "59"),
        c: common_vendor.n($data.num == index ? "active" : "")
      };
    }),
    b: common_vendor.f($data.papers, (item, k0, i0) => {
      return {
        a: common_vendor.t(item.paper),
        b: common_vendor.t(item.name),
        c: item._id,
        d: `/pages/paper/paper?_id=${item._id}&name=${item.name}`
      };
    })
  };
}
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/paperlist/paperlist.js.map
