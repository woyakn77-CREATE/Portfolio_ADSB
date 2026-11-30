// Click-to-load demo frames, so a heavy 3D page only loads when someone asks for it.
document.querySelectorAll('[data-demo]').forEach(function (box) {
  var btn = box.querySelector('button');
  if (!btn) return;
  btn.addEventListener('click', function () {
    var f = document.createElement('iframe');
    f.src = box.getAttribute('data-demo');
    f.title = box.getAttribute('data-title') || 'Live demo';
    f.loading = 'lazy';
    f.setAttribute('allowfullscreen', '');
    box.innerHTML = '';
    box.appendChild(f);
  });
});
