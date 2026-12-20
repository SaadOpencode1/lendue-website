// Light and dark switch for the Lendue site.
//
// The head of each page sets data-theme before the body is parsed, and the CSS
// shows only the matching screenshot (img.dark-only / img.light-only). So the
// right image is the one the browser loads: there is no swap and no flash.
// This file only handles the header button and the browser theme-color.
(function () {
  var root = document.documentElement;
  var btn = document.querySelector('.theme-toggle');
  var meta = document.getElementById('theme-color');

  function paint(theme) {
    root.setAttribute('data-theme', theme);
    if (meta) meta.setAttribute('content', theme === 'light' ? '#f5f7fc' : '#080f1c');
  }

  paint(root.getAttribute('data-theme') || 'dark');

  if (btn) {
    btn.addEventListener('click', function () {
      var next = root.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
      try { localStorage.setItem('lendue-theme', next); } catch (e) {}
      paint(next);
    });
  }

  // The hero picture is on screen at once, so fetch the other theme's copy in
  // the background. Switching then shows it straight away, with no blank gap.
  window.addEventListener('load', function () {
    var hero = document.querySelectorAll('.phone img');
    for (var i = 0; i < hero.length; i++) {
      var pre = new Image();
      pre.src = hero[i].getAttribute('src');
    }
  });
})();
