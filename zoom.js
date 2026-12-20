// Click a screen to see it big.
//
// Every screenshot is a pair of images (dark and light); CSS shows one. So the
// zoom takes the src of the picture that is on screen, not of the one it took
// the click on. Click anywhere or press Escape to close.
(function () {
  var box = document.getElementById('lightbox');
  if (!box) return;

  var big = box.querySelector('img');
  var close = box.querySelector('.lightbox-close');
  var opener = null;

  function shownImg(host) {
    var imgs = host.querySelectorAll('img');
    for (var i = 0; i < imgs.length; i++) {
      if (imgs[i].offsetParent !== null) return imgs[i];
    }
    return imgs[0] || null;
  }

  function open(host) {
    var img = shownImg(host);
    if (!img) return;
    opener = host;
    big.src = img.currentSrc || img.src;
    big.alt = img.alt || '';
    box.hidden = false;
    document.documentElement.style.overflow = 'hidden';
    close.focus();
  }

  function hide() {
    box.hidden = true;
    big.removeAttribute('src');
    document.documentElement.style.overflow = '';
    if (opener && opener.focus) opener.focus();
    opener = null;
  }

  var hosts = document.querySelectorAll('.zoomable');
  for (var i = 0; i < hosts.length; i++) {
    hosts[i].addEventListener('click', function () { open(this); });
  }

  close.addEventListener('click', function (e) { e.stopPropagation(); hide(); });
  box.addEventListener('click', hide);
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && !box.hidden) hide();
  });
})();
