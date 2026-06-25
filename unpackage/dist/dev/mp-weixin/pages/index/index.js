"use strict";
const common_vendor = require("../../common/vendor.js");
const common_assets = require("../../common/assets.js");
const calendarVue = () => "../../components/calendar/calendar.js";
const _sfc_main = {
  components: {
    calendar: calendarVue
  },
  data() {
    return {
      num: 0,
      banners: [{
        src: "https://mp-105a9ff5-2971-4ac1-982f-bbf78b5e8229.cdn.bspapp.com/banners/1.png",
        _id: 1,
        text: "简历制作"
      }],
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0,
      name: "国庆节",
      datetime: "2026-10-01 00:00:00"
    };
  },
  onLoad() {
    this.getHolidayFn().then(
      () => {
        this.downTimeFn(this.datetime);
      }
    );
  },
  methods: {
    downTimeFn(datetime) {
      const d1 = /* @__PURE__ */ new Date();
      const d2 = new Date(datetime);
      let nowTime = d1.getTime();
      let futureTime = d2.getTime();
      let times = futureTime - nowTime;
      if (times < 0)
        return false;
      let s = times / 1e3;
      this.days = Math.floor(s / 3600 / 24);
      this.hours = Math.floor(s / 3600 % 24);
      this.minutes = Math.floor(s % 3600 / 60);
      this.seconds = Math.floor(s % 60);
    },
    async getHolidayFn() {
      await common_vendor._r.callFunction({
        name: "holiday"
      }).then(
        (resData) => {
          if (resData.result && resData.result.data) {
            let data = resData.result.data;
            this.name = data[0].name;
            this.datetime = data[0].datetime;
          }
        }
      ).catch((err) => {
        common_vendor.index.__f__("log", "at pages/index/index.vue:128", err);
      });
    },
    changeImageFn(event) {
      this.num = event.detail.current;
    },
    jumpToCateFn() {
      common_vendor.index.navigateTo({
        url: "/pages/cate/cate"
      });
    },
    jumpToPaperListFn() {
      common_vendor.index.navigateTo({
        url: "/pages/paperlist/paperlist"
      });
    }
  }
};
if (!Array) {
  const _easycom_calendar2 = common_vendor.resolveComponent("calendar");
  _easycom_calendar2();
}
const _easycom_calendar = () => "../../components/calendar/calendar.js";
if (!Math) {
  _easycom_calendar();
}
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return common_vendor.e({
    a: common_vendor.t($data.name),
    b: common_vendor.t($data.days),
    c: common_vendor.t($data.hours),
    d: common_vendor.t($data.minutes),
    e: common_vendor.t($data.seconds),
    f: common_vendor.f($data.banners, (item, k0, i0) => {
      return {
        a: common_vendor.t(item.text),
        b: item.src,
        c: item._id
      };
    }),
    g: common_vendor.o((...args) => $options.changeImageFn && $options.changeImageFn(...args), "32"),
    h: $data.num
  }, {}, {
    j: common_assets._imports_0,
    k: common_vendor.o((...args) => $options.jumpToCateFn && $options.jumpToCateFn(...args), "e2"),
    l: common_assets._imports_1,
    m: common_vendor.o((...args) => $options.jumpToPaperListFn && $options.jumpToPaperListFn(...args), "16")
  });
}
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/index/index.js.map
