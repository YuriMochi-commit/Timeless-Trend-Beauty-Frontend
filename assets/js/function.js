'use strict';
// Common page behaviour. Every step checks that its element or library exists.
document.addEventListener('DOMContentLoaded', function () {
  var progress = document.getElementById('progress');
  if (progress) {
    progress.addEventListener('click', function () { window.scrollTo({ top: 0, behavior: 'smooth' }); });
    window.addEventListener('scroll', function () {
      progress.style.display = window.scrollY > 300 ? 'grid' : 'none';
    });
  }
  if (window.Swiper) {
    document.querySelectorAll('.mySwiper').forEach(function (el) {
      new Swiper(el, {
        slidesPerView: 1, spaceBetween: 24,
        pagination: { el: el.querySelector('.swiper-pagination'), clickable: true },
        navigation: { nextEl: el.querySelector('.swiper-button-next'), prevEl: el.querySelector('.swiper-button-prev') },
        breakpoints: { 640: { slidesPerView: 2 }, 992: { slidesPerView: 3 } }
      });
    });
  }
  if (window.AOS) AOS.init({ duration: 700, once: true });
  if (window.GLightbox) GLightbox();
});
function hidePreloader() {
  var loader = document.getElementById('preloader');
  if (loader) loader.style.display = 'none';
}
window.addEventListener('load', hidePreloader);
setTimeout(hidePreloader, 4000); // do not stay stuck if one image or CDN file is slow
