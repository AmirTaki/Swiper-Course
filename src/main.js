document.addEventListener("DOMContentLoaded", () => {

    const swiper = new Swiper (".swiper-container", {
        slidesPerView :1,
        spaceBetween: 20,
        loop: false,

        pagination: {
            el :  ".swiper-pagination",
        }, 
        navigation: {
            nextEl: ".swiper-button-next",
            prevEl: ".swiper-button-prev",
        },
        lazy : true,
        lazyPreloaderClass: 'swiper-lazy-preloader',
        lazyPreloadPrevNext: 1,
        // autoplay : true
        // autoplay : {
        //     delay: 1000,
        //     disableOnInteraction: true,
        //     stopOnLastSlide : false,
        //     reverseDirection: true,
        //     pauseOnMouseEnter : true
        // }
        
        
        
        // breakpoints:{
        //     600 : {
        //         slidesPerView : 2,
        //         spaceBetween: 30
        //     },
        //     1024:{
        //         slidesPerView: 3,
        //         spaceBetween: 40
        //     }
        // }
    });
})