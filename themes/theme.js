// Colour themes. Loaded as a plain (blocking) script in <head> so the page is painted in the right theme from the
// first frame. It sets <html data-theme="light | dark | light-hc | dark-hc">; themes/modhob.css holds the colours.
// The member's choice is kept in this browser (localStorage). "system" follows the operating system's light/dark
// setting, and picks the high-contrast version when the system asks for more contrast.
(function () {
  var KEY = "mh-theme";
  var CHOICES = [
    ["system", "Match my system"],
    ["light", "Mod Hob light"],
    ["dark", "Mod Hob dark"],
    ["light-hc", "High contrast light"],
    ["dark-hc", "High contrast dark"],
  ];
  var dark = window.matchMedia("(prefers-color-scheme: dark)");
  var more = window.matchMedia("(prefers-contrast: more)");

  function valid(value) { return CHOICES.some(function (c) { return c[0] === value; }); }
  function get() {
    var saved = null;
    try { saved = localStorage.getItem(KEY); } catch (e) { /* storage blocked: fall back to system */ }
    return valid(saved) ? saved : "system";
  }
  function resolve(choice) {
    if (choice !== "system") return choice;
    return (dark.matches ? "dark" : "light") + (more.matches ? "-hc" : "");
  }
  function apply() {
    var theme = resolve(get());
    document.documentElement.setAttribute("data-theme", theme);
    document.dispatchEvent(new CustomEvent("mh-theme-change", { detail: { choice: get(), theme: theme } }));
  }
  function set(choice) {
    if (!valid(choice)) return;
    try { localStorage.setItem(KEY, choice); } catch (e) { /* not saved, still applied for this page */ }
    apply();
  }
  function onSystemChange() { if (get() === "system") apply(); }
  [dark, more].forEach(function (mq) {
    if (mq.addEventListener) mq.addEventListener("change", onSystemChange); else mq.addListener(onSystemChange);
  });
  // Another tab changed the theme.
  window.addEventListener("storage", function (e) { if (e.key === KEY) apply(); });

  window.mhTheme = { choices: CHOICES, get: get, set: set, resolve: resolve };
  apply();
})();
