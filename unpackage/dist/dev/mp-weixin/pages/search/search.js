"use strict";
const common_vendor = require("../../common/vendor.js");
const TopicItem = () => "../../components/TopicItem/TopicItem.js";
const _sfc_main = {
  components: {
    TopicItem
  },
  data() {
    return {
      arr: [],
      text: "",
      historys: []
    };
  },
  onLoad() {
    let historysArr = common_vendor.index.getStorageSync("HISTORYS");
    if (historysArr) {
      this.historys = historysArr;
    }
  },
  methods: {
    findHistoryFn(kw) {
      this.text = kw;
      this.searchFn();
    },
    clearHistoryFn() {
      this.historys = [];
    },
    async searchFn() {
      if (this.text == "") {
        common_vendor.index.showToast({
          title: "输入框不能为空",
          icon: "none"
        });
        return false;
      }
      common_vendor.index.showLoading({
        title: "正在搜索..."
      });
      let index = this.historys.indexOf(this.text);
      if (index > -1) {
        this.historys.splice(index, 1);
      }
      this.historys.push(this.text);
      common_vendor.index.setStorageSync("HISTORYS", this.historys);
      let that = this;
      await common_vendor._r.callFunction({
        name: "searchInterview",
        data: {
          keyword: this.text
        }
      }).then(
        (resData) => {
          if (resData.result && resData.result.data) {
            let data = resData.result.data;
            that.arr = data;
            common_vendor.index.setStorageSync("INTERVIEW", data);
          }
        }
      ).catch((err) => {
        common_vendor.index.__f__("log", "at pages/search/search.vue:99", err);
        common_vendor.index.hideLoading();
      });
      common_vendor.index.hideLoading();
    }
  }
};
if (!Array) {
  const _component_topic_item = common_vendor.resolveComponent("topic-item");
  _component_topic_item();
}
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return common_vendor.e({
    a: common_vendor.o((...args) => $options.searchFn && $options.searchFn(...args), "05"),
    b: $data.text,
    c: common_vendor.o(($event) => $data.text = $event.detail.value, "a7"),
    d: common_vendor.o((...args) => $options.searchFn && $options.searchFn(...args), "19"),
    e: $data.historys.length != 0
  }, $data.historys.length != 0 ? {
    f: common_vendor.f($data.historys, (kw, j, i0) => {
      return {
        a: common_vendor.t(kw),
        b: j,
        c: common_vendor.o(($event) => $options.findHistoryFn(kw), j)
      };
    }),
    g: common_vendor.o((...args) => $options.clearHistoryFn && $options.clearHistoryFn(...args), "08")
  } : {}, {
    h: $data.arr.length != 0
  }, $data.arr.length != 0 ? {
    i: common_vendor.p({
      data: $data.arr
    })
  } : {});
}
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/search/search.js.map
