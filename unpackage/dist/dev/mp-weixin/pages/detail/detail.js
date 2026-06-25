"use strict";
const common_vendor = require("../../common/vendor.js");
const _sfc_main = {
  data() {
    return {
      arr: [],
      current: 0
    };
  },
  methods: {
    previewImage(imageUrl) {
      common_vendor.index.previewImage({
        current: imageUrl,
        // 当前显示图片的http链接
        urls: [imageUrl]
        // 需要预览的图片http链接列表
      });
    },
    prevFn() {
      let num = this.current;
      num--;
      if (num < 0) {
        num = 0;
        common_vendor.index.showToast({
          title: "没有上一题了",
          icon: "none"
        });
      }
      this.current = num;
    },
    nextFn() {
      let num = this.current;
      num++;
      if (num > this.arr.length - 1) {
        num = this.arr.length - 1;
        common_vendor.index.showToast({
          title: "没有下一题了",
          icon: "none"
        });
      }
      this.current = num;
    },
    changeFn(event) {
      this.current = event.detail.current;
    }
  },
  onLoad(options) {
    if (options._id) {
      this._id = options._id;
      let data = common_vendor.index.getStorageSync("INTERVIEW");
      if (data) {
        let newData = data.map((item) => {
          if (item.answer && item.answer.includes("\n")) {
            item.answers = item.answer.split("\n");
          }
          return item;
        });
        this.arr = newData;
        for (let i = 0; i < data.length; i++) {
          if (data[i]._id == options._id) {
            this.current = i;
            break;
          }
        }
      }
    }
  }
};
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return {
    a: common_vendor.f($data.arr, (item, k0, i0) => {
      return common_vendor.e({
        a: common_vendor.t(item.question),
        b: item.picUrl
      }, item.picUrl ? {
        c: common_vendor.o(($event) => $options.previewImage(item.picUrl), item._id),
        d: item.picUrl
      } : {}, {
        e: item.answers
      }, item.answers ? {
        f: common_vendor.f(item.answers, (opt, i, i1) => {
          return {
            a: common_vendor.t(i + 1),
            b: common_vendor.t(opt),
            c: i
          };
        })
      } : {
        g: common_vendor.t(item.answer)
      }, {
        h: item._id
      });
    }),
    b: $data.current,
    c: common_vendor.o((...args) => $options.changeFn && $options.changeFn(...args), "66"),
    d: common_vendor.o((...args) => $options.prevFn && $options.prevFn(...args), "30"),
    e: common_vendor.t($data.current + 1),
    f: common_vendor.t($data.arr.length),
    g: common_vendor.o((...args) => $options.nextFn && $options.nextFn(...args), "e7")
  };
}
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/detail/detail.js.map
