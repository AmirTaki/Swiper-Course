document.addEventListener("DOMContentLoaded", () => {

    const swiper = new Swiper (".mySwiper", {
        slidesPerView :4,
        spaceBetween: 10,
        loop: true,

       
        navigation: {
            nextEl: ".swiper-button-next",
            prevEl: ".swiper-button-prev",
        },
    });

    const swiper2 = new Swiper (".mySwiper2", {
        slidesPerView :1,
        loop:true,
        spaceBetween: 10,
  

        navigation: {
            nextEl: ".swiper-button-next",
            prevEl: ".swiper-button-prev",
        },
        thumbs:{
            swiper:swiper
        }
    });
})