(function ($) {
    $(document).ready(function () {
      "use strict";
  
      $("#typewriter").typewriter({
        prefix: "",
        text: ["Im Nayeon", "Yoo Jeongyeon", "Momo Jjang", "Sana Jjang", "Park Jihyo", "Mina Jjang", "Kim Dahyun", "Son Chaeyoung", "Chou Tzuyu"],
        typeDelay: 100,
        waitingTime: 1500,
        blinkSpeed: 800
      });
      document.getElementById("sandwich-btn").addEventListener('click', function (e) {
        document.getElementById("link").play();
      });
  
      $('.equalizer').on('click', function (e) {
        $(".sound-text").toggleClass("move-up");
      });
  
      // MENU TOGGLE
      $(document).ready(function () {
        $(".sandwich-btn").on("click", function () {
          $(this).toggleClass("open");
          $(".navigation-menu").toggleClass("open");
          $(".sandwich-text").toggleClass("move-up");
        });
      });

      var source = "audio/audio.mp3";
      var audio = new Audio();
      audio.addEventListener("load", function () {
        audio.play();
      }, true);
      audio.src = source;
      audio.autoplay = true;
      audio.loop = true;
      audio.volume = 0.2;
  
      $('.equalizer').click();
      var playing = true;
      $('.equalizer').on('click', function (e) {
        if (playing == false) {
          audio.play();
          playing = true;
  
        } else {
          audio.pause();
          playing = false;
        }
      });
  
      // PAGE TRANSITION
      $('.navigation-menu li a').on('click', function (e) {
        $('.transition-overlay').toggleClass("active");
      });
  
      $('.navigation-menu li a').on('click', function (e) {
        e.preventDefault();
        var goTo = this.getAttribute("href");
  
        setTimeout(function () {
          window.location = goTo;
        }, 1000);
      });
  
      // SLIDER
      var interleaveOffset = 0.5;
      var swiperOptions = {
        loop: true,
        speed: 1000,
        parallax: true,
        autoplay: {
          delay: 3500,
          disableOnInteraction: false,
        },
        grabCursor: true,
        pagination: {
          el: '.swiper-pagination',
          type: 'fraction',
        },
        navigation: {
          nextEl: '.swiper-button-next',
          prevEl: '.swiper-button-prev',
        },
        on: {
          progress: function () {
            var swiper = this;
            for (var i = 0; i < swiper.slides.length; i++) {
              var slideProgress = swiper.slides[i].progress;
              var innerOffset = swiper.width * interleaveOffset;
              var innerTranslate = slideProgress * innerOffset;
              swiper.slides[i].querySelector(".slide-inner").style.transform =
                "translate3d(" + innerTranslate + "px, 0, 0)";
            }
          },
          touchStart: function () {
            var swiper = this;
            for (var i = 0; i < swiper.slides.length; i++) {
              swiper.slides[i].style.transition = "";
            }
          },
          setTransition: function (speed) {
            var swiper = this;
            for (var i = 0; i < swiper.slides.length; i++) {
              swiper.slides[i].style.transition = speed + "ms";
              swiper.slides[i].querySelector(".slide-inner").style.transition =
                speed + "ms";
            }
          }
        }
      };
  
      var swiper = new Swiper(".swiper-container", swiperOptions);
  
      // SMOOTH SCROLL for GET STARTED
      $('a.btn-ghost[href^="#"]').on('click', function (e) {
        var href = this.getAttribute('href');
        if (!href || href === '#') return;
        var $target = $(href);
        if ($target.length) {
          e.preventDefault();
          $('html, body').stop().animate({
            scrollTop: $target.offset().top
          }, 600, 'swing');
        }
      });

      // EQUALIZER
      function randomBetween(range) {
        var min = range[0],
          max = range[1];
        if (min < 0) {
          return min + Math.random() * (Math.abs(min) + max);
        } else {
          return min + Math.random() * max;
        }
      }
  
      $.fn.equalizerAnimation = function (speed, barsHeight) {
        var $equalizer = $(this);
        setInterval(function () {
          $equalizer.find('span').each(function (i) {
            $(this).css({
              height: randomBetween(barsHeight[i]) + 'px'
            });
          });
        }, speed);
        $equalizer.on('click', function (e) {
          $equalizer.toggleClass('paused');
        });
      }
  
      var barsHeight = [
        [2, 10],
        [5, 14],
        [11, 8],
        [1, 19],
        [9, 1],
        [13, 3]
      ];
      $('.equalizer').equalizerAnimation(250, barsHeight);
  
      var pageSection = $(".bg-image");
      pageSection.each(function (indx) {
        if ($(this).attr("data-background")) {
          $(this).css("background-image", "url(" + $(this).data("background") + ")");
        }
      });
  
    });
  
    $(window).load(function () {
      $("body").addClass("page-loaded");
    });
  
  })(jQuery);