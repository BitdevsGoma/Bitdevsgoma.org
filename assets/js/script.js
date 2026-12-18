(function () {
  var root = document.documentElement;
  var toggle = document.querySelector('.Theme-toggle');

  if (!toggle) return;

  function getTheme() {
    return root.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
  }

  function updateToggle(theme) {
    var isDark = theme === 'dark';
    var label = isDark
      ? toggle.getAttribute('data-label-light')
      : toggle.getAttribute('data-label-dark');
    toggle.setAttribute('aria-pressed', isDark ? 'true' : 'false');
    toggle.setAttribute('aria-label', label);
    toggle.setAttribute('title', label);
  }

  updateToggle(getTheme());

  toggle.addEventListener('click', function () {
    var nextTheme = getTheme() === 'dark' ? 'light' : 'dark';
    root.setAttribute('data-theme', nextTheme);
    try {
      localStorage.setItem('theme', nextTheme);
    } catch (error) {}
    updateToggle(nextTheme);
  });
})();