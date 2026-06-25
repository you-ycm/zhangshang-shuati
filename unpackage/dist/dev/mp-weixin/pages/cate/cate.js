"use strict";
const common_vendor = require("../../common/vendor.js");
const _sfc_main = {
  __name: "cate",
  setup(__props) {
    const num = common_vendor.ref(0);
    const cates = common_vendor.ref([]);
    const menus = common_vendor.ref([]);
    const isLoadingCate = common_vendor.ref(true);
    const chooseCateFn = (name, value) => {
      num.value = value;
      getMenuFn(name);
    };
    const getMenuFn = async (name) => {
      await common_vendor._r.callFunction({
        name: "menu",
        data: {
          name
        }
      }).then(
        (resData) => {
          common_vendor.index.__f__("log", "at pages/cate/cate.vue:61", resData);
          if (resData.result && resData.result.data) {
            menus.value = resData.result.data;
          }
        }
      ).catch((err) => {
        common_vendor.index.__f__("log", "at pages/cate/cate.vue:69", err);
      });
    };
    const getCategoryFn = async () => {
      await common_vendor._r.callFunction({
        name: "category"
      }).then(
        (resData) => {
          common_vendor.index.__f__("log", "at pages/cate/cate.vue:80", resData);
          if (resData.result && resData.result.data) {
            let data = resData.result.data;
            cates.value = data;
            isLoadingCate.value = false;
            if (data.length > 0) {
              getMenuFn(data[0].name);
            }
          }
        }
      ).catch(
        (err) => {
          common_vendor.index.__f__("log", "at pages/cate/cate.vue:94", err);
        }
      );
    };
    getCategoryFn();
    return (_ctx, _cache) => {
      return common_vendor.e({
        a: common_vendor.f(cates.value, (item, index, i0) => {
          return {
            a: item.iconUrl,
            b: common_vendor.t(item.name),
            c: common_vendor.o(($event) => chooseCateFn(item.name, index), item._id),
            d: item._id,
            e: common_vendor.n(num.value == index ? "active" : "")
          };
        }),
        b: isLoadingCate.value
      }, isLoadingCate.value ? {
        c: common_vendor.f(4, (item, i, i0) => {
          return {
            a: i
          };
        })
      } : {}, {
        d: menus.value.length != 0
      }, menus.value.length != 0 ? {
        e: common_vendor.f(menus.value, (item, index, i0) => {
          return {
            a: common_vendor.t(index + 1),
            b: common_vendor.t(item.text),
            c: `/pages/topiclist/topiclist?text=${item.text}`,
            d: item._id
          };
        })
      } : {}, {
        f: menus.value.length == 0
      }, menus.value.length == 0 ? {} : {});
    };
  }
};
wx.createPage(_sfc_main);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/cate/cate.js.map
