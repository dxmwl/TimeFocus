(function () {
  "use strict";

  var dict = {
    zh: {
      title: "时分专注 — 番茄钟与待办清单",
      description: "时分专注把番茄钟、待办、习惯打卡和目标进度放在一起。无需账号，离线可用。仅支持 iPhone。",
      brand: "时分专注",
      navFeatures: "功能",
      navDownload: "下载",
      navPrivacy: "隐私与支持",
      navHome: "返回首页",
      langSwitch: "EN",
      iconAlt: "时分专注图标",
      tagline: "把待办和专注，放进同一个清单",
      heroSub: "番茄钟、习惯打卡、目标进度和本地统计。无需账号，打开就能用。",
      ctaIos: "App Store 下载",
      ctaFeatures: "看看怎么用",
      shotNote: "以下画面来自应用截图，界面以实际版本为准。",
      todoKicker: "01 · 待办",
      todoTitle: "一个列表，管好所有待办。",
      todoLede: "习惯、目标、正计时和倒计时都放在同一页。今日专注一目了然，点一下就能开始。",
      todoAlt: "待办首页：今日专注总览和待办列表",
      todoCap: "待办页：今日专注、筛选和一键开始",
      todoStepsTitle: "打开就能开始",
      todoStep1: "进入「待办」，查看今日专注和待办列表；",
      todoStep2: "按番茄钟、习惯、目标筛选，或搜索标题；",
      todoStep3: "点右侧按钮开始专注，或点「快速专注」。",
      todoChip1: "四种待办",
      todoChip2: "搜索筛选",
      todoChip3: "拖拽排序",
      pomoKicker: "02 · 专注计时",
      pomoTitle: "沉浸专注，进入心流。",
      pomoLede: "番茄钟支持专注、短休息和长休息自动轮转。计时页有 8 种时钟样式，正计时和倒计时也能切换。",
      pomoAlt: "专注计时页：沙漏时钟和开始专注按钮",
      pomoCap: "计时页：选择时钟样式，开始这一轮专注",
      pomoStepsTitle: "选一个样式再开始",
      pomoStep1: "从待办进入计时页，或点「快速专注」；",
      pomoStep2: "切换翻页、沙漏、波浪等时钟样式；",
      pomoStep3: "点「开始专注」，结束后会记下这一次时长。",
      pomoChip1: "8 款时钟",
      pomoChip2: "自动轮转",
      pomoChip3: "中断可恢复",
      colKicker: "03 · 待办集",
      colTitle: "分类归档，一切井井有条。",
      colLede: "按工作、习惯和目标把待办放进不同集合。颜色和图标用来区分，列表更清楚。",
      colAlt: "待办集列表：工作、习惯和目标分组",
      colCap: "待办集：按主题分组，点进去继续管理",
      colStepsTitle: "先分组，再专注",
      colStep1: "打开「待办集」，查看已有分组；",
      colStep2: "新建集合，选颜色和图标；",
      colStep3: "把相关待办放进同一组，需要时再调整顺序。",
      colChip1: "彩色分组",
      colChip2: "图标区分",
      colChip3: "随时调整",
      statsKicker: "04 · 数据统计",
      statsTitle: "看见每一步专注和进步。",
      statsLede: "累计时长、今日状态、连续天数和近 7 天趋势都在统计页。需要时还能生成分享海报。",
      statsAlt: "数据统计页：累计专注和近 7 天趋势",
      statsCap: "统计页：今日状态、连续天数和近 7 天趋势",
      statsStepsTitle: "做完再回头看",
      statsStep1: "打开「数据统计」，查看累计专注和完成次数；",
      statsStep2: "对照今日状态、连续天数和近 7 天趋势；",
      statsStep3: "需要分享时，生成海报并保存到相册。",
      statsChip1: "每日每周",
      statsChip2: "连续打卡",
      statsChip3: "分享海报",
      timeKicker: "05 · 时间轴",
      timeTitle: "每天的专注，都有迹可循。",
      timeLede: "按日期回看每一次专注和打卡。日历周视图能帮你快速找到那一天。",
      timeAlt: "历史时间轴：按日期查看专注和完成记录",
      timeCap: "时间轴：选一天，回看专注与完成记录",
      timeStepsTitle: "按天回看记录",
      timeStep1: "在待办页点日历图标，进入历史时间轴；",
      timeStep2: "左右切换周，再点选要看的日期；",
      timeStep3: "查看当天专注时长、完成记录和备注。",
      timeChip1: "日历周视图",
      timeChip2: "专注记录",
      timeChip3: "打卡备注",
      detailKicker: "06 · 待办详情",
      detailTitle: "每个目标，都清晰可追踪。",
      detailLede: "打开一条待办，能看到今日和累计的专注次数与时长。习惯可打卡，目标可看进度，然后继续开始专注。",
      detailAlt: "待办详情：今日和累计专注统计",
      detailCap: "待办详情：进度、统计，以及开始专注",
      detailStepsTitle: "从一条待办看进度",
      detailStep1: "在列表中点开一条待办；",
      detailStep2: "查看今日和累计专注，以及习惯或目标进度；",
      detailStep3: "打卡、标记完成，或直接开始下一轮专注。",
      detailChip1: "进度可见",
      detailChip2: "习惯打卡",
      detailChip3: "目标追踪",
      moreKicker: "07 · 更多能力",
      moreTitle: "日常要用的，尽量放在一起。",
      moreLede: "除了上面这些，还有桌面小组件、本地提醒、数据备份和深色模式。具体以应用内界面为准。",
      widgetTitle: "桌面小组件",
      widgetDesc: "在主屏幕查看今日专注和待办，不用先打开应用。",
      noticeTitle: "本地提醒",
      noticeDesc: "倒计时结束和目标到期可在本机提醒，开关可在设置里关闭。",
      backupTitle: "导入导出",
      backupDesc: "换机前导出 JSON 备份，新设备再导入。也可一键清除全部数据。",
      themeTitle: "深色与语言",
      themeDesc: "主题可跟随系统、浅色或深色，界面支持中文和 English。",
      soundTitle: "提示音与常亮",
      soundDesc: "专注结束可播放提示音或震动，计时过程中也可保持屏幕常亮。",
      bgTitle: "计时背景",
      bgDesc: "计时页可选用本地渐变背景，让这一轮专注更沉浸。",
      whoKicker: "08 · 适合谁用",
      whoTitle: "学习、工作和日常打卡，都能用。",
      whoLede: "目前仅支持 iPhone，系统需 iOS 15.0 及以上。打开就能开始，不必先注册。",
      studyTitle: "学生备考",
      studyDesc: "用番茄钟切分自习时间，再用习惯和目标盯住每天的进度。",
      workTitle: "深度工作",
      workDesc: "把要做的事放进清单，开始一轮专注，结束后留下可回看的记录。",
      habitTitle: "日常自律",
      habitDesc: "阅读、运动、背单词都可以按周期打卡，连续天数会记在统计里。",
      privacyKicker: "使用前可以先看这些",
      privacyTitle: "待办和专注记录，默认留在你的手机里。",
      privacyLede: "无需账号，核心功能可离线使用。相册写入和通知只在对应功能里申请。",
      localTitle: "本机保存",
      localDesc: "待办、专注记录和偏好设置保存在本机。换机前请先导出备份。",
      permissionTitle: "按需授权",
      permissionDesc: "保存海报时才会请求写入相册；开启提醒后才会请求通知权限。",
      freeTitle: "核心功能免费、无广告",
      freeDesc: "部分进阶功能需要会员。应用内无广告。同意隐私政策后，友盟会做匿名的启动与页面访问统计。",
      privacyMore: "查看隐私说明与联系方式 →",
      footPrivacy: "隐私与支持",
      footPolicy: "隐私政策",
      footTerms: "用户协议",
      footStore: "App Store",
      footEmail: "联系邮箱",
      footWechat: "客服微信：dxmcpjl。工作日一般会在 1–2 个工作日内回复。",
      footNote: "时分专注是一款离线效率工具。页面截图来自应用素材，实际功能以安装版本为准。",
      privacyPageTitle: "隐私与支持 — 时分专注",
      privacyPageDesc: "时分专注的隐私政策、常见问题、客服微信和联系方式。",
      privacyHeading: "隐私与支持",
      privacyUpdated: "更新日期：2027 年 1 月 2 日 · 开发者：常利兵",
      privacyLead: "时分专注以本地存储为主。你的数据默认保存在自己的设备上，只有在你主动使用 iCloud 备份时才会存入你自己的 iCloud。同意隐私政策后，友盟统计会用于匿名的启动与页面访问统计。",
      policyTitle: "隐私政策",
      faqTitle: "常见问题",
      faq1: "一定要联网吗？待办、计时、统计和时间轴都可离线使用。",
      faq2: "如何开始一次专注？在待办页点快速专注，或打开一条待办进入计时页，再点开始。少于 10 秒的专注不会被记录。",
      faq3: "换手机怎么办？先在「我的 → 导出数据」生成备份，再到新设备用「导入数据」恢复。",
      faq4: "为什么会请求通知权限？用于倒计时结束或目标到期当天的本机提醒。你可以随时在应用或系统设置中关闭。",
      faq5: "如何添加桌面小组件？长按主屏幕空白处，点左上角“＋”，搜索“时分专注”后添加。",
      contactTitle: "联系我们",
      contactBody: "使用中遇到问题，欢迎通过微信或邮件联系。请尽量说明手机型号、系统版本和具体操作步骤。",
      contactName: "开发者：常利兵",
      contactWechat: "微信：dxmcpjl",
      contactEmailLabel: "邮箱：",
      termsLink: "查看用户协议",
      backHome: "← 返回首页",
      termsPageTitle: "用户协议 — 时分专注",
      termsPageDesc: "时分专注用户协议。",
      termsHeading: "用户协议",
      termsUpdated: "生效日期：2027 年 1 月 2 日 · 开发者：常利兵",
      termsLead: "下载、安装或使用“时分专注”，即表示你已阅读并同意本协议；如不同意，请停止使用。"
    },
    en: {
      title: "Time Focus — Pomodoro and to-do list",
      description: "Time Focus keeps a Pomodoro timer, todos, habits, and goals in one offline app. No account required. iPhone only.",
      brand: "Time Focus",
      navFeatures: "Features",
      navDownload: "Download",
      navPrivacy: "Support",
      navHome: "Home",
      langSwitch: "中文",
      iconAlt: "Time Focus icon",
      tagline: "Todos and focus, in one list",
      heroSub: "Pomodoro, habits, goals, and local stats. No account, ready when you open it.",
      ctaIos: "Download on the App Store",
      ctaFeatures: "See how it works",
      shotNote: "The screens below are app screenshots. The installed app is the source of truth.",
      todoKicker: "01 · Todos",
      todoTitle: "One list for every todo.",
      todoLede: "Habits, goals, count-up, and countdown tasks share the same page. Today’s focus is visible, and you can start with one tap.",
      todoAlt: "Todo home with today’s focus summary and task list",
      todoCap: "Todos: today’s focus, filters, and a one-tap start",
      todoStepsTitle: "Open it and start",
      todoStep1: "Open Todos to see today’s focus and your list.",
      todoStep2: "Filter by Pomodoro, habit, or goal, or search by title.",
      todoStep3: "Tap the button on a card, or use Quick Focus.",
      todoChip1: "Four todo types",
      todoChip2: "Search and filters",
      todoChip3: "Drag to reorder",
      pomoKicker: "02 · Focus timer",
      pomoTitle: "Settle in and start a focus session.",
      pomoLede: "Pomodoro sessions rotate through focus, short break, and long break. The timer page has 8 clock styles, plus count-up and countdown.",
      pomoAlt: "Focus timer with an hourglass clock and Start button",
      pomoCap: "Timer: pick a clock style, then start this session",
      pomoStepsTitle: "Pick a style, then start",
      pomoStep1: "Open the timer from a todo, or tap Quick Focus.",
      pomoStep2: "Switch among flip, hourglass, wave, and other clocks.",
      pomoStep3: "Tap Start Focus. The session length is saved when you finish.",
      pomoChip1: "8 clock styles",
      pomoChip2: "Auto rotation",
      pomoChip3: "Resume if interrupted",
      colKicker: "03 · Collections",
      colTitle: "Group the list so it stays clear.",
      colLede: "Put work, habits, and goals into separate collections. Colors and icons make each group easy to spot.",
      colAlt: "Collections for work, habits, and goals",
      colCap: "Collections: group by theme, then keep managing",
      colStepsTitle: "Group first, then focus",
      colStep1: "Open Collections to see your groups.",
      colStep2: "Create a collection and choose a color and icon.",
      colStep3: "Move related todos into the same group and reorder as needed.",
      colChip1: "Color groups",
      colChip2: "Icon labels",
      colChip3: "Reorder anytime",
      statsKicker: "04 · Stats",
      statsTitle: "See each stretch of focus.",
      statsLede: "Totals, today’s status, streaks, and the last 7 days live on the Stats page. You can also make a share poster.",
      statsAlt: "Stats page with total focus time and a 7-day trend",
      statsCap: "Stats: today, streaks, and the last 7 days",
      statsStepsTitle: "Look back after the work",
      statsStep1: "Open Stats to see total focus time and completed sessions.",
      statsStep2: "Check today, your streak, and the 7-day trend.",
      statsStep3: "When you want to share, make a poster and save it to Photos.",
      statsChip1: "Daily and weekly",
      statsChip2: "Streaks",
      statsChip3: "Share posters",
      timeKicker: "05 · Timeline",
      timeTitle: "Every day’s focus stays on the record.",
      timeLede: "Review each focus session and check-in by date. The week calendar helps you jump to that day.",
      timeAlt: "History timeline with daily focus and completion records",
      timeCap: "Timeline: pick a day and review the record",
      timeStepsTitle: "Review by day",
      timeStep1: "On Todos, tap the calendar icon to open History.",
      timeStep2: "Move between weeks, then pick a date.",
      timeStep3: "See that day’s focus time, completions, and notes.",
      timeChip1: "Week calendar",
      timeChip2: "Focus records",
      timeChip3: "Check-in notes",
      detailKicker: "06 · Todo detail",
      detailTitle: "Each goal stays easy to track.",
      detailLede: "Open a todo to see today’s and lifetime focus counts. Habits can be checked in, goals show progress, and you can start the next session.",
      detailAlt: "Todo detail with today and lifetime focus stats",
      detailCap: "Detail: progress, stats, and Start Focus",
      detailStepsTitle: "Track progress from one todo",
      detailStep1: "Open a todo from the list.",
      detailStep2: "Check today’s and lifetime focus, plus habit or goal progress.",
      detailStep3: "Check in, mark it done, or start the next focus session.",
      detailChip1: "Visible progress",
      detailChip2: "Habit check-in",
      detailChip3: "Goal tracking",
      moreKicker: "07 · More",
      moreTitle: "The daily extras stay close by.",
      moreLede: "Home Screen widgets, local reminders, backup, and dark mode are also included. The installed app is the source of truth.",
      widgetTitle: "Home Screen widgets",
      widgetDesc: "See today’s focus and todos on the Home Screen without opening the app first.",
      noticeTitle: "Local reminders",
      noticeDesc: "Countdown completion and goal due dates can notify you on this phone. You can turn them off.",
      backupTitle: "Import and export",
      backupDesc: "Export a JSON backup before changing phones, then import it on the new device. You can also clear all data.",
      themeTitle: "Dark mode and language",
      themeDesc: "Theme can follow the system, light, or dark. The interface supports Chinese and English.",
      soundTitle: "Sound and keep-awake",
      soundDesc: "A finished session can play a sound or vibrate. The timer can also keep the screen awake.",
      bgTitle: "Timer backgrounds",
      bgDesc: "The timer page can use local gradient backgrounds for a quieter session.",
      whoKicker: "08 · Who it’s for",
      whoTitle: "Study, deep work, and daily check-ins.",
      whoLede: "Currently iPhone only, requiring iOS 15.0 or later. Open it and start. No sign-up.",
      studyTitle: "Exam prep",
      studyDesc: "Split study time with Pomodoro sessions, then use habits and goals to watch daily progress.",
      workTitle: "Deep work",
      workDesc: "Put the work on a list, start a session, and keep a record you can review later.",
      habitTitle: "Daily routines",
      habitDesc: "Reading, running, and vocabulary can be checked in on a cycle. Streaks show up in Stats.",
      privacyKicker: "Before you start",
      privacyTitle: "Todos and focus records stay on your phone by default.",
      privacyLede: "No account is required, and the core features work offline. Photo adding and notifications are requested only for those features.",
      localTitle: "Stored on device",
      localDesc: "Todos, focus records, and preferences stay on this phone. Export a backup before changing devices.",
      permissionTitle: "Permissions on demand",
      permissionDesc: "Photos access is requested only when saving a poster. Notifications are requested only after you turn reminders on.",
      freeTitle: "Free core features, no ads",
      freeDesc: "Some advanced features require membership. The app has no ads. After you agree to the privacy policy, Umeng Analytics records anonymous launches and page visits.",
      privacyMore: "Read privacy notes and contact details →",
      footPrivacy: "Privacy & Support",
      footPolicy: "Privacy Policy",
      footTerms: "Terms of Use",
      footStore: "App Store",
      footEmail: "Email",
      footWechat: "Support WeChat: dxmcpjl. Replies usually arrive within 1–2 business days.",
      footNote: "Time Focus is an offline productivity app. Page screenshots come from app assets. Features depend on the installed version.",
      privacyPageTitle: "Privacy & Support — Time Focus",
      privacyPageDesc: "Time Focus privacy policy, frequently asked questions, support WeChat, and contact details.",
      privacyHeading: "Privacy & Support",
      privacyUpdated: "Updated: 2 January 2027 · Developer: Chang Libing",
      privacyLead: "Time Focus stores your data on your own device by default. It goes to your own iCloud only when you choose to use iCloud Backup. After you agree to the privacy policy, Umeng Analytics is used for anonymous launch and page-visit stats.",
      policyTitle: "Privacy Policy",
      faqTitle: "Frequently asked questions",
      faq1: "Do I need a network? Todos, timing, stats, and the timeline work offline.",
      faq2: "How do I start a session? Tap Quick Focus, or open a todo and enter the timer, then tap Start. Sessions shorter than 10 seconds are not saved.",
      faq3: "Changing phones? Export a backup in Me → Export data, then import it on the new device.",
      faq4: "Why ask for notifications? They remind you on this phone when a countdown ends or a goal is due. You can turn them off in the app or in Settings.",
      faq5: "How do I add a widget? Touch and hold the Home Screen, tap +, search for Time Focus, then add it.",
      contactTitle: "Contact us",
      contactBody: "If something goes wrong, reach us on WeChat or email. Please include the phone model, system version, and the steps you took.",
      contactName: "Developer: Chang Libing",
      contactWechat: "WeChat: dxmcpjl",
      contactEmailLabel: "Email: ",
      termsLink: "Read the Terms of Use",
      backHome: "← Back to home",
      termsPageTitle: "Terms of Use — Time Focus",
      termsPageDesc: "Time Focus Terms of Use.",
      termsHeading: "Terms of Use",
      termsUpdated: "Effective: 2 January 2027 · Developer: Chang Libing",
      termsLead: "By downloading, installing, or using Time Focus, you agree to these terms. If you do not agree, please stop using the app."
    }
  };

  function readLang() {
    var query = new URLSearchParams(window.location.search).get("lang");
    if (query === "en" || query === "zh") return query;
    try {
      var saved = window.localStorage.getItem("timefocus-lang");
      if (saved === "en" || saved === "zh") return saved;
    } catch (err) {}
    return (navigator.language || "").toLowerCase().indexOf("en") === 0 ? "en" : "zh";
  }

  function apply(lang) {
    var copy = dict[lang] || dict.zh;
    var page = document.body.getAttribute("data-page");
    document.documentElement.lang = lang === "en" ? "en" : "zh-Hans";
    document.documentElement.setAttribute("data-lang", lang);
    document.title = page === "privacy" ? copy.privacyPageTitle : page === "terms" ? copy.termsPageTitle : copy.title;
    var meta = document.querySelector('meta[name="description"]');
    if (meta) {
      meta.setAttribute("content", page === "privacy" ? copy.privacyPageDesc : page === "terms" ? copy.termsPageDesc : copy.description);
    }

    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var key = el.getAttribute("data-i18n");
      if (copy[key]) el.textContent = copy[key];
    });
    document.querySelectorAll("[data-i18n-alt]").forEach(function (el) {
      var key = el.getAttribute("data-i18n-alt");
      if (copy[key]) el.setAttribute("alt", copy[key]);
    });

    var toggle = document.getElementById("lang-toggle");
    if (toggle) {
      toggle.textContent = copy.langSwitch;
      toggle.setAttribute("aria-label", lang === "en" ? "切换到中文" : "Switch to English");
    }

    document.querySelectorAll("a[data-keep-lang]").forEach(function (link) {
      var href = link.getAttribute("data-href") || link.getAttribute("href");
      link.setAttribute("data-href", href);
      var url = new URL(href, window.location.href);
      url.searchParams.set("lang", lang);
      var file = url.pathname.endsWith("/") ? "./" : url.pathname.split("/").pop();
      link.setAttribute("href", file + url.search + url.hash);
    });

    document.documentElement.classList.add("i18n-ready");
    try { window.localStorage.setItem("timefocus-lang", lang); } catch (err) {}
  }

  function setLang(lang) {
    var url = new URL(window.location.href);
    url.searchParams.set("lang", lang);
    window.history.replaceState({}, "", url.pathname + url.search + url.hash);
    apply(lang);
  }

  window.TimeFocusI18n = { apply: apply, setLang: setLang, readLang: readLang };

  document.addEventListener("DOMContentLoaded", function () {
    apply(readLang());
    var toggle = document.getElementById("lang-toggle");
    if (!toggle) return;
    toggle.addEventListener("click", function () {
      setLang(document.documentElement.getAttribute("data-lang") === "en" ? "zh" : "en");
    });
  });
})();
