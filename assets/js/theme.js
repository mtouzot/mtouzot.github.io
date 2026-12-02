const themeMap = {
  'default-light': true,
  'default-dark': true,
  'solarized-light': true,
  'solarized-dark': true,
  'sepia-light': true,
  'sepia-dark': true
};

const selector = document.getElementById('themeSelector');
const toggle = document.getElementById('themeToggle');
const options = document.getElementById('themeOptions');
const buttons = document.querySelectorAll('#themeOptions button');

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

function setOpen(open) {
  options.hidden = !open;
  toggle.hidden = open;
  toggle.setAttribute('aria-expanded', String(open));
  if (open) {
    var current = options.querySelector('[aria-pressed="true"]') || buttons[0];
    current.focus();
  }
}

toggle.addEventListener('click', function () {
  setOpen(true);
});

buttons.forEach(function (button) {
  button.addEventListener('click', function () {
    applyTheme(button.dataset.themeValue, true);
    setOpen(false);
    toggle.focus();
  });
});

document.addEventListener('keydown', function (e) {
  if (e.key === 'Escape' && !options.hidden) {
    setOpen(false);
    toggle.focus();
  }
});

document.addEventListener('click', function (e) {
  if (!options.hidden && !selector.contains(e.target)) {
    setOpen(false);
  }
});

var stored = null;
try { stored = localStorage.getItem('theme'); } catch (e) {}
applyTheme(stored, false);