"use strict";
const common_vendor = require("../../common/vendor.js");
const _sfc_main = {
  data() {
    return {
      right: 0,
      wrong: 0,
      obj: {
        /// 记录考试成绩
        account: "zhangsan",
        user: "张三",
        score: 100,
        isPass: "",
        paper: "HTMLCSS",
        topics: [
          {
            type: "a",
            question: "分段是哪个标签",
            options: [
              { _id: "1", text: "A.h2", checked: true },
              { _id: "2", text: "B.p", checked: false },
              { _id: "3", text: "C.div", checked: false },
              { _id: "4", text: "D.a", checked: false }
            ],
            done: false,
            myAnswer: "A",
            answer: "B"
          },
          {
            type: "b",
            question: "超链接点击时一定会打开新的窗口",
            options: [
              { _id: "5", text: "对", checked: false },
              { _id: "6", text: "错", checked: true }
            ],
            done: false,
            myAnswer: "错",
            answer: "错"
          },
          {
            type: "c",
            question: "#fff表示___色",
            done: false,
            myAnswer: "黑",
            answer: "黑"
          },
          {
            type: "d",
            question: "html中div是什么标签",
            done: false,
            myAnswer: "div是HTML中最基础的块级容器标签",
            answer: "div是HTML中最基础的块级容器标签"
          }
        ],
        total: 0
      }
    };
  }
};
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return {
    a: common_vendor.t($data.obj.paper),
    b: common_vendor.t($data.obj.account),
    c: common_vendor.t($data.obj.user),
    d: common_vendor.t($data.obj.score),
    e: common_vendor.t($data.right),
    f: common_vendor.t($data.wrong),
    g: common_vendor.t($data.obj.isPass),
    h: common_vendor.f($data.obj.topics, (item, index, i0) => {
      return common_vendor.e({
        a: item.type == "a"
      }, item.type == "a" ? {
        b: common_vendor.t(index + 1),
        c: common_vendor.t(item.question),
        d: common_vendor.f(item.options, (opt, k1, i1) => {
          return {
            a: common_vendor.t(opt.text),
            b: opt._id,
            c: common_vendor.n(opt.checked ? item.myAnswer != item.answer ? "wrong" : "active" : "")
          };
        }),
        e: common_vendor.t(item.myAnswer),
        f: common_vendor.t(item.answer)
      } : {}, {
        g: item.type == "b"
      }, item.type == "b" ? {
        h: common_vendor.t(index + 1),
        i: common_vendor.t(item.question),
        j: common_vendor.f(item.options, (opt, k1, i1) => {
          return {
            a: common_vendor.t(opt.text),
            b: opt._id,
            c: common_vendor.n(opt.checked ? item.myAnswer != item.answer ? "wrong" : "active" : "")
          };
        }),
        k: common_vendor.t(item.myAnswer),
        l: common_vendor.t(item.answer)
      } : {}, {
        m: item.type == "c"
      }, item.type == "c" ? {
        n: common_vendor.t(index + 1),
        o: common_vendor.t(item.question),
        p: item.myAnswer,
        q: common_vendor.o(($event) => item.myAnswer = $event.detail.value, index),
        r: common_vendor.t(item.myAnswer),
        s: common_vendor.t(item.answer)
      } : {}, {
        t: item.type == "d"
      }, item.type == "d" ? {
        v: common_vendor.t(index + 1),
        w: common_vendor.t(item.question),
        x: item.myAnswer,
        y: common_vendor.o(($event) => item.myAnswer = $event.detail.value, index),
        z: common_vendor.t(item.myAnswer),
        A: common_vendor.t(item.answer)
      } : {}, {
        B: index
      });
    })
  };
}
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/result/result.js.map
