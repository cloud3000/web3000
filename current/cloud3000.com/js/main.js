// Select DOM Items
const menuBtn = document.querySelector(".menu-btn");
const menu = document.querySelector(".menu");
const menuNav = document.querySelector(".menu-nav");
const menuBranding = document.querySelector(".menu-branding");
const navItems = document.querySelectorAll(".nav-item");

// Set Initial State Of Menu
let showMenu = false;

menuBtn.addEventListener("click", toggleMenu);

function toggleMenu() {
  if (!showMenu) {
    menuBtn.classList.add("close");
    menu.classList.add("show");
    menuNav.classList.add("show");
    menuBranding.classList.add("show");
    navItems.forEach((item) => item.classList.add("show"));

    // Set Menu State
    showMenu = true;
  } else {
    menuBtn.classList.remove("close");
    menu.classList.remove("show");
    menuNav.classList.remove("show");
    menuBranding.classList.remove("show");
    navItems.forEach((item) => item.classList.remove("show"));

    // Set Menu State
    showMenu = false;
  }
}

function closemsg() {
  document.getElementById("mydiv").style.display = "none";
  document.getElementById("alertbox").style.display = "none";
}

lightBox = function getFocus(n) {
  document.getElementById("divtitle").innerText = " ";
  for (let i = 0; i < 10; i++) {
    document.getElementById("p" + (i + 1)).innerText = " ";
  }
  job = n;
  document.getElementById("alertbox").style.display = "table";
  document.getElementById("mydiv").style.display = "table";
  document.getElementById("divtitle").innerText = workHistory.jobs[job].title;
  for (let i = 0; i < workHistory.jobs[job].p.length; i++) {
    document.getElementById("p" + (i + 1)).innerText =
      workHistory.jobs[job].p[i].tx;
  }
};

// Make the DIV element draggable:
dragElement(document.getElementById("mydiv"));

function dragElement(elmnt) {
  var pos1 = 0,
    pos2 = 0,
    pos3 = 0,
    pos4 = 0;
  if (document.getElementById(elmnt.id + "header")) {
    // if present, the header is where you move the DIV from:
    document.getElementById(elmnt.id + "header").onmousedown = dragMouseDown;
  } else {
    // otherwise, move the DIV from anywhere inside the DIV:
    elmnt.onmousedown = dragMouseDown;
  }

  function dragMouseDown(e) {
    e = e || window.event;
    e.preventDefault();
    // get the mouse cursor position at startup:
    pos3 = e.clientX;
    pos4 = e.clientY;
    document.onmouseup = closeDragElement;
    // call a function whenever the cursor moves:
    document.onmousemove = elementDrag;
  }

  function elementDrag(e) {
    e = e || window.event;
    e.preventDefault();
    // calculate the new cursor position:
    pos1 = pos3 - e.clientX;
    pos2 = pos4 - e.clientY;
    pos3 = e.clientX;
    pos4 = e.clientY;
    // set the element's new position:
    elmnt.style.top = elmnt.offsetTop - pos2 + "px";
    elmnt.style.left = elmnt.offsetLeft - pos1 + "px";
  }

  function closeDragElement() {
    // stop moving when mouse button is released:
    document.onmouseup = null;
    document.onmousemove = null;
  }
}
TZ24Widgets.defineWidgets(
  "db",
  (function () {
    var e = "undefined";
    function t(e) {
      return (e < 0 ? "-" : "") + ((e = Math.abs(e)) < 10 ? "0" + e : e);
    }
    var n = function (t, n, a) {
      var s;
      (this._renderTo = null),
        (this._locale = a),
        typeof n.container_id !== e &&
          (this._renderTo = document.getElementById(n.container_id));
      var r = 12,
        p = 1,
        o = 0;
      typeof n.hourtype !== e && (r = n.hourtype),
        typeof n.showseconds !== e && (p = parseInt(n.showseconds, 10)),
        typeof n.showdate !== e && (o = parseInt(n.showdate, 10)),
        (s =
          12 == r
            ? "<span>%h</span><span>%i</span><span>%s</span><sup>%ampm</sup>"
            : "<span>%H</span><span>%i</span><span>%s</span>"),
        p || (s = s.replace("<span>%s</span>", "")),
        (this._template = '<div class="w24tz-time">' + s + "</div>"),
        o && (this._template += "<p>%lday, %mon %mday, %Y</p>");
    };
    return (
      (n.prototype.waitForCss = function () {
        return !0;
      }),
      (n.prototype.render = function (e, n) {
        var a,
          s = new Date(e);
        this._renderTo.innerHTML = this._template
          .replace("%Y", String(s.getUTCFullYear()))
          .replace("%mon", this._locale.months(s.getUTCMonth()))
          .replace("%lday", this._locale.weekdays(s.getUTCDay()))
          .replace("%mday", String(s.getUTCDate()))
          .replace("%H", t(s.getUTCHours()))
          .replace(
            "%h",
            ((a = s.getUTCHours()), a > 11 && (a -= 12), 0 == a && (a = 12), a)
          )
          .replace("%i", t(s.getUTCMinutes()))
          .replace("%s", t(s.getUTCSeconds()))
          .replace(
            "%ampm",
            (function (e) {
              return e > 11 ? "PM" : "AM";
            })(s.getUTCHours())
          );
      }),
      n
    );
  })()
);
TZ24Widgets.defineLocale("en", {
  weekdays: [
    "Sunday",
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday",
  ],
  months: [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ],
  coordinates: ["North", "South", "East", "West"],
});
TZ24Widgets.setClocksData({
  tzutc: {
    has_transitions: false,
    dst_starts: null,
    dst_ends: null,
    raw_offset: "0",
    dst_offset: 0,
    dst_starts_local: null,
    dst_ends_local: null,
  },
});
