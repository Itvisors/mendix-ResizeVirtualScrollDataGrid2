// Theme switch (AidenCommonUI): apply the stored light/dark choice before the first paint, to prevent a flash of the light theme.
// Load this file synchronously in the <head> of theme/web/index.html and theme/web/login.html,
// before {{themecss}}:   <script src="js/aiden-theme-init.js"></script>
// It is an external file (not inline) so it also works with a strict Content Security Policy.
// The dark class is read from localStorage (written by the JS actions setTheme / applyStoredTheme);
// when nothing is stored, the Mendix Atlas 4 default class 'theme-dark' is used.
// Keep the storage keys and default class in sync with AidenCommonUI.setTheme / applyStoredTheme.
(function () {
    var MODE_STORAGE_KEY = "aiden-theme-mode";
    var DARK_CLASS_STORAGE_KEY = "aiden-theme-dark-class";
    var DEFAULT_DARK_CLASS = "theme-dark";

    try {
        var mode = window.localStorage.getItem(MODE_STORAGE_KEY);
        var darkClass = window.localStorage.getItem(DARK_CLASS_STORAGE_KEY);
        darkClass = darkClass ? darkClass.trim() : "";
        if (darkClass === "") {
            darkClass = DEFAULT_DARK_CLASS;
        }
        var prefersDark = !!window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
        if (mode === "Dark" || (mode !== "Light" && prefersDark)) {
            document.documentElement.classList.add(darkClass);
        }
    } catch (e) {
        // localStorage unavailable or invalid class name: keep the light theme, JS action applyStoredTheme corrects it if needed
    }
})();
