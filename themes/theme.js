// Colour themes. Loaded as a plain (blocking) script in <head> so the page is painted in the right theme from the
// first frame. It sets <html data-theme="light | dark | light-hc | dark-hc">; themes/modhob.css holds the colours.
// The member's choice is kept in this browser (localStorage). "system" follows the operating system's light/dark
// setting, and picks the high-contrast version when the system asks for more contrast.
// A site with only some versions names them on this script: <script data-versions="light-hc dark-hc" src="…">. Whoever asks
// for one it doesn't have gets the nearest: contrast matters more than light or dark. The site's usual colours are "light".
// Apps that should always look alike, such as the workspace and the EP tracker, share the choice: put data-shared on this script
// in each. It is then kept in a cookie, which apps on one host share. For apps on subdomains, name the parent: data-shared="modhob.ca".
// A site that should only change when a visitor asks names its usual version: data-default="light". "Match my device" is then a
// choice like any other, except for devices that ask for more contrast, which are still followed.
// Any <button data-mh-theme="dark"> turns the dark version on and off, and says which with aria-pressed.
// Any <select data-mh-theme> on the page chooses the theme, with nothing else to load.
(function () {
  var KEY = "mh-theme";
  var CHOICES = [
    ["system", "Match my device"],
    ["light", "Mod Hob light"],
    ["dark", "Mod Hob dark"],
    ["light-hc", "High contrast light"],
    ["dark-hc", "High contrast dark"],
  ];
  var shared = document.currentScript ? document.currentScript.getAttribute("data-shared") : null;
  var usual = document.currentScript ? document.currentScript.getAttribute("data-default") : null;
  var named = document.currentScript && document.currentScript.getAttribute("data-versions");
  var has = named === null || named === undefined ? null : ("light " + named).split(/\s+/);
  var NEAREST = {"dark": ["dark", "light"], "light-hc": ["light-hc", "dark-hc", "light"], "dark-hc": ["dark-hc", "light-hc", "dark", "light"], "light": ["light"]};
  var dark = window.matchMedia("(prefers-color-scheme: dark)");
  var more = window.matchMedia("(prefers-contrast: more)");

  function valid(value) { return CHOICES.some(function (c) { return c[0] === value; }); }
  function cookie() {
    var found = shared === null ? null : document.cookie.match(/(?:^|; )mh-theme=([a-z-]+)/);
    return found && valid(found[1]) ? found[1] : null;
  }
  function share(choice) {
    if (shared === null) return;
    document.cookie = KEY + "=" + choice + "; path=/; max-age=31536000; samesite=lax" + (shared ? "; domain=" + shared : "") + (location.protocol === "https:" ? "; secure" : "");
  }
  function get() {
    var saved = cookie();
    if (saved) return saved;
    try { saved = localStorage.getItem(KEY); } catch (e) { /* storage blocked: fall back to system */ }
    return valid(saved) ? saved : valid(usual) && !more.matches ? usual : "system";
  }
  function resolve(choice) {
    var wanted = choice !== "system" ? choice : (dark.matches ? "dark" : "light") + (more.matches ? "-hc" : "");
    return has ? NEAREST[wanted].filter(function (v) { return has.indexOf(v) >= 0; })[0] : wanted;
  }
  function apply() {
    var theme = resolve(get());
    document.documentElement.setAttribute("data-theme", theme);
    document.dispatchEvent(new CustomEvent("mh-theme-change", { detail: { choice: get(), theme: theme } }));
  }
  function set(choice) {
    if (!valid(choice)) return;
    share(choice);
    try { localStorage.setItem(KEY, choice); } catch (e) { /* not saved, still applied for this page */ }
    apply();
  }
  function onSystemChange() { apply(); }
  [dark, more].forEach(function (mq) {
    if (mq.addEventListener) mq.addEventListener("change", onSystemChange); else mq.addListener(onSystemChange);
  });
  // Another tab changed the theme.
  window.addEventListener("storage", function (e) { if (e.key === KEY) apply(); });
  // Back from an app that shares the choice, by the Back button or from another tab: it may have changed there.
  if (shared !== null) {
    try { if (!cookie() && valid(localStorage.getItem(KEY))) share(localStorage.getItem(KEY)); } catch (e) { /* nothing saved here yet */ }
    window.addEventListener("pageshow", function (e) { if (e.persisted) apply(); });
    document.addEventListener("visibilitychange", function () { if (!document.hidden) apply(); });
  }

  function choosers() {
    document.querySelectorAll('button[data-mh-theme="dark"]').forEach(function (button) {
      function show() { button.setAttribute("aria-pressed", String(resolve(get()).indexOf("dark") === 0)); }
      show();
      button.addEventListener("click", function () { set(button.getAttribute("aria-pressed") === "true" ? "light" : "dark"); });
      document.addEventListener("mh-theme-change", show);
    });
    document.querySelectorAll("select[data-mh-theme]").forEach(function (box) {
      var offered = Array.prototype.some.call(box.options, function (o) { return o.value === get(); });
      box.value = offered ? get() : "system";
      box.addEventListener("change", function () { set(box.value); });
      document.addEventListener("mh-theme-change", function () { if (valid(get())) box.value = get(); }); // changed elsewhere on the page
    });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", choosers); else choosers();

  window.mhTheme = { choices: CHOICES, get: get, set: set, resolve: resolve };
  apply();
})();
