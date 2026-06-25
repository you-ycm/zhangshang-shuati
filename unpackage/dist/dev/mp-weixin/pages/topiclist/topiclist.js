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
      text: ""
    };
  },
  onLoad(options) {
    common_vendor.index.__f__("log", "at pages/topiclist/topiclist.vue:24", options);
    let {
      text
    } = options;
    if (text) {
      this.getInterviewListFn(text);
      this.text = text;
    }
  },
  methods: {
    async getInterviewListFn(value) {
      await common_vendor._r.callFunction({
        name: "interview",
        data: {
          text: value
        }
      }).then(
        (resData) => {
          common_vendor.index.__f__("log", "at pages/topiclist/topiclist.vue:44", resData);
          if (resData.result && resData.result.data) {
            let data = resData.result.data;
            this.arr = data;
            common_vendor.index.setStorageSync("INTERVIEW", data);
          }
        }
      ).catch((err) => {
        common_vendor.index.__f__("log", "at pages/topiclist/topiclist.vue:54", err);
      });
    }
  }
};
if (!Array) {
  const _component_topic_item = common_vendor.resolveComponent("topic-item");
  _component_topic_item();
}
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return {
    a: common_vendor.t($data.text),
    b: common_vendor.p({
      data: $data.arr
    })
  };
}
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/topiclist/topiclist.js.map
