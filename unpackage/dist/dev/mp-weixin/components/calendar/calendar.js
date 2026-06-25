"use strict";
const common_vendor = require("../../common/vendor.js");
const _sfc_main = {
  data() {
    return {
      weekDays: ["日", "一", "二", "三", "四", "五", "六"],
      currentYear: (/* @__PURE__ */ new Date()).getFullYear(),
      currentMonth: (/* @__PURE__ */ new Date()).getMonth() + 1,
      signedDates: [],
      // 已签到的日期数组
      continuousDays: 0,
      // 连续签到天数
      todaySigned: false,
      // 今天是否已签到
      showSuccess: false,
      // 显示签到成功提示
      signPoints: 5
      // 签到积分
    };
  },
  computed: {
    // 生成日历日期数组
    calendarDates() {
      const year = this.currentYear;
      const month = this.currentMonth;
      const firstDay = new Date(year, month - 1, 1);
      const lastDay = new Date(year, month, 0);
      const firstDayWeek = firstDay.getDay();
      const daysInMonth = lastDay.getDate();
      const prevMonthLastDay = new Date(year, month - 1, 0).getDate();
      new Date(year, month, 1).getDay();
      const dates = [];
      for (let i = firstDayWeek - 1; i >= 0; i--) {
        const day = prevMonthLastDay - i;
        dates.push({
          day,
          isCurrentMonth: false,
          isToday: false,
          isSigned: this.isDateSigned(year, month - 1, day),
          date: new Date(year, month - 2, day)
        });
      }
      const today = /* @__PURE__ */ new Date();
      for (let i = 1; i <= daysInMonth; i++) {
        const isToday = today.getFullYear() === year && today.getMonth() + 1 === month && today.getDate() === i;
        dates.push({
          day: i,
          isCurrentMonth: true,
          isToday,
          isSigned: this.isDateSigned(year, month, i),
          date: new Date(year, month - 1, i)
        });
      }
      const totalCells = 42;
      const remainingCells = totalCells - dates.length;
      for (let i = 1; i <= remainingCells; i++) {
        dates.push({
          day: i,
          isCurrentMonth: false,
          isToday: false,
          isSigned: this.isDateSigned(year, month + 1, i),
          date: new Date(year, month, i)
        });
      }
      return dates;
    }
  },
  mounted() {
    this.loadSignData();
  },
  methods: {
    // 加载签到数据
    loadSignData() {
      try {
        const signData = common_vendor.index.getStorageSync("signData") || {};
        this.signedDates = signData.signedDates || [];
        this.continuousDays = signData.continuousDays || 0;
        const today = /* @__PURE__ */ new Date();
        const todayStr = this.formatDate(today);
        this.todaySigned = this.signedDates.includes(todayStr);
      } catch (e) {
        common_vendor.index.__f__("error", "at components/calendar/calendar.vue:169", "加载签到数据失败:", e);
      }
    },
    // 检查指定日期是否已签到
    isDateSigned(year, month, day) {
      const dateStr = `${year}-${month.toString().padStart(2, "0")}-${day.toString().padStart(2, "0")}`;
      return this.signedDates.includes(dateStr);
    },
    // 格式化日期为 YYYY-MM-DD
    formatDate(date) {
      const year = date.getFullYear();
      const month = (date.getMonth() + 1).toString().padStart(2, "0");
      const day = date.getDate().toString().padStart(2, "0");
      return `${year}-${month}-${day}`;
    },
    // 上个月
    prevMonth() {
      if (this.currentMonth === 1) {
        this.currentMonth = 12;
        this.currentYear--;
      } else {
        this.currentMonth--;
      }
    },
    // 下个月
    nextMonth() {
      if (this.currentMonth === 12) {
        this.currentMonth = 1;
        this.currentYear++;
      } else {
        this.currentMonth++;
      }
    },
    // 处理日期点击
    handleDateClick(date) {
      if (!date.isCurrentMonth)
        return;
      common_vendor.index.__f__("log", "at components/calendar/calendar.vue:212", "点击日期:", date);
    },
    // 处理签到
    handleSign() {
      if (this.todaySigned)
        return;
      const today = /* @__PURE__ */ new Date();
      const todayStr = this.formatDate(today);
      this.signedDates.push(todayStr);
      this.todaySigned = true;
      this.calculateContinuousDays();
      this.saveSignData();
      this.showSuccess = true;
      this.submitSignToServer();
    },
    // 计算连续签到天数
    calculateContinuousDays() {
      let continuous = 1;
      const today = /* @__PURE__ */ new Date();
      for (let i = 1; i <= 30; i++) {
        const checkDate = new Date(today);
        checkDate.setDate(today.getDate() - i);
        const checkDateStr = this.formatDate(checkDate);
        if (this.signedDates.includes(checkDateStr)) {
          continuous++;
        } else {
          break;
        }
      }
      this.continuousDays = continuous;
    },
    // 保存签到数据到本地存储
    saveSignData() {
      try {
        const signData = {
          signedDates: this.signedDates,
          continuousDays: this.continuousDays
        };
        common_vendor.index.setStorageSync("signData", signData);
      } catch (e) {
        common_vendor.index.__f__("error", "at components/calendar/calendar.vue:269", "保存签到数据失败:", e);
      }
    },
    // 提交签到到服务器（模拟）
    submitSignToServer() {
      common_vendor.index.__f__("log", "at components/calendar/calendar.vue:276", "提交签到数据:", this.signedDates);
    }
  }
};
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return common_vendor.e({
    a: common_vendor.t($data.continuousDays),
    b: common_vendor.o((...args) => $options.prevMonth && $options.prevMonth(...args), "1b"),
    c: common_vendor.t($data.currentYear),
    d: common_vendor.t($data.currentMonth),
    e: common_vendor.o((...args) => $options.nextMonth && $options.nextMonth(...args), "fe"),
    f: common_vendor.f($data.weekDays, (day, k0, i0) => {
      return {
        a: common_vendor.t(day),
        b: day
      };
    }),
    g: common_vendor.f($options.calendarDates, (date, index, i0) => {
      return common_vendor.e({
        a: common_vendor.t(date.day),
        b: date.isSigned && date.isCurrentMonth
      }, date.isSigned && date.isCurrentMonth ? {} : {}, {
        c: index,
        d: date.isCurrentMonth ? 1 : "",
        e: date.isToday ? 1 : "",
        f: date.isSigned ? 1 : "",
        g: !date.isCurrentMonth ? 1 : "",
        h: common_vendor.o(($event) => $options.handleDateClick(date), index)
      });
    }),
    h: common_vendor.t($data.todaySigned ? "今日已签到" : "立即签到"),
    i: $data.todaySigned ? 1 : "",
    j: $data.todaySigned,
    k: common_vendor.o((...args) => $options.handleSign && $options.handleSign(...args), "7c"),
    l: $data.showSuccess
  }, $data.showSuccess ? {
    m: common_vendor.t($data.signPoints),
    n: common_vendor.t($data.continuousDays),
    o: common_vendor.o(($event) => $data.showSuccess = false, "4d")
  } : {});
}
const Component = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render], ["__scopeId", "data-v-3a94fe31"]]);
wx.createComponent(Component);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/components/calendar/calendar.js.map
