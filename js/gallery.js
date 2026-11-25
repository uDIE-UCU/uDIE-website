(function () {

  'use strict';

  var links = Array.prototype.slice.call(document.querySelectorAll('.photo-mosaic a'));
  var viewer = document.getElementById('photo-viewer');
  var image = viewer.querySelector('img');
  var counter = viewer.querySelector('.photo-viewer-count');
  var current = 0;

  function show(i) {
    current = (i + links.length) % links.length;
    image.src = links[current].href;
    image.alt = links[current].querySelector('img').alt;
    counter.textContent = (current + 1) + ' / ' + links.length;
  }

  links.forEach(function (link, i) {
    link.addEventListener('click', function (e) {
      e.preventDefault();
      show(i);
      viewer.showModal();
    });
  });

  viewer.querySelector('.photo-viewer-prev').addEventListener('click', function () { show(current - 1); });
  viewer.querySelector('.photo-viewer-next').addEventListener('click', function () { show(current + 1); });
  viewer.querySelector('.photo-viewer-close').addEventListener('click', function () { viewer.close(); });

  // click outside the photo closes it
  viewer.addEventListener('click', function (e) {
    if (e.target === viewer) viewer.close();
  });

  viewer.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowLeft') show(current - 1);
    if (e.key === 'ArrowRight') show(current + 1);
  });
})();
