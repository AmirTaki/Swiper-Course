document.addEventListener("DOMContentLoaded", () => {

    const swiper = new Swiper (".swiper-container", {
        slidesPerView :1,
        spaceBetween: 20,
        loop: true,
        pagination: {
            el :  ".swiper-pagination",
        }, 
        navigation: {
            nextEl: ".swiper-button-next",
            prevEl: ".swiper-button-prev",
        },
        breakpoints:{
            600 : {
                slidesPerView : 2,
                spaceBetween: 30
            },
            1024:{
                slidesPerView: 3,
                spaceBetween: 40
            }
        }
    });
})