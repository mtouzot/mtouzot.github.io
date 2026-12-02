const themeMap = {
  'default-light': true,
  'default-dark': true,
  'solarized-light': true,
  'solarized-dark': true,
  'sepia-light': true,
  'sepia-dark': true
};

const buttons = document.querySelectorAll('#themeSelector button');

function applyTheme(theme, save) {
  if (!themeMap[theme]) theme = 'default-light';
  document.documentElement.setAttribute('data-theme', theme);
  buttons.forEach(function (button) {
    button.setAttribute('aria-pressed', String(button.dataset.themeValue === theme));
  });
  if (save) {
    try { localStorage.setItem('theme', theme); } catch (e) {}
  }
}

buttons.forEach(function (button) {
  button.addEventListener('click', function () {
    applyTheme(button.dataset.themeValue, true);
  });
});

var stored = null;
try { stored = localStorage.getItem('theme'); } catch (e) {}
applyTheme(stored, false);