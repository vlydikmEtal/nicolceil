var swiper = new Swiper(".mySwiper", {
  slidesPerView: 'auto',
  centeredSlides: false,
  loop: true,
  spaceBetween: 30,
  speed: 800,

  slidesOffsetAfter: 50,

  observer: false,
  observeParents: false,
  observeSlideChildren: false,

  watchSlidesVisibility: false,
  watchSlidesProgress: false,

  preloadImages: false,
  lazy: true,

  autoplay: {
    delay: 3000,
    disableOnInteraction: false,
  },

});