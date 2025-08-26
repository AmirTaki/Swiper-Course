document.addEventListener("DOMContentLoaded", () => {


    const swiper2 = new Swiper (".mySwiper2", {
        slidesPerView :1,
        loop:true,
        spaceBetween: 10,
  

        navigation: {
            nextEl: ".swiper-button-next",
            prevEl: ".swiper-button-prev",
        },
        
        zoom : {
            toggle: true, 
            maxRatio: 5,
            minRatio: 1
        }


    });
})


/*

// Pseudocode for simulateTouch in Swiper.js

if (simulateTouch) {
  // Listen for mouse events
  element.addEventListener('mousedown', onTouchStart);
  element.addEventListener('mousemove', onTouchMove);
  element.addEventListener('mouseup', onTouchEnd);

  // Listen for touch events
  element.addEventListener('touchstart', onTouchStart);
  element.addEventListener('touchmove', onTouchMove);
  element.addEventListener('touchend', onTouchEnd);
}

*/