(function () {
  var root = document.documentElement;
  var toggle = document.querySelector('.Theme-toggle');

  if (!toggle) return;

  function getTheme() {
    return root.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
  }

  function updateToggle(theme) {
    var isDark = theme === 'dark';
    toggle.setAttribute('aria-pressed', isDark ? 'true' : 'false');
    toggle.setAttribute('aria-label', isDark ? 'Passer au theme clair' : 'Passer au theme sombre');
    toggle.setAttribute('title', isDark ? 'Passer au theme clair' : 'Passer au theme sombre');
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