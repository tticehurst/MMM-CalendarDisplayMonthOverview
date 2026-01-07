Module.register("MMM-CalendarDisplayMonthOverview", {
  defaults: {},

  start() {
    this.events = [];

    this.nunjucksEnvironment().addFilter("toDayNumber", (date) => {
      return new Date(date).getDate();
    });
  },

  notificationReceived(notification, pl) {
    if (notification === "CAL_DISPLAY_EVENTS") {
      this.month = pl.today.toLocaleDateString("default", { month: "long" });
      this.today = pl.today;
      this.events = pl.events;
      this.days = pl.days;

      this.updateDom();
    }
  },

  getTemplate() {
    return "CalendarDisplayMonthOverview.njk";
  },

  getStyles() {
    return ["CalendarDisplayMonthOverview.css"];
  },

  getTemplateData() {
    return {
      events: this.events,
      today: this.today,
      month: this.month,
      days: this.days
    };
  }
});
