(function ($) {
   "use strict";

   //========== PRELOADER ==========>
   let preloader = document.querySelectorAll(".preloader");
   preloader.forEach((wrap) => {
      let bubble = document.querySelector(".press-bubble");
      if (wrap.classList.contains("action")) {
         bubble.addEventListener("click", () => {
            wrap.classList.add("active");
         });
      } else {
         wrap.classList.add("active");
      }
   });

   //========== PRELOADER// ==========>

   //========== GET HEADER HEIGHT/==========>
   let header = document.querySelector(".header-area");
   document.documentElement.style.setProperty(
      "--header-h",
      header.clientHeight + "px"
   );
   //========== GET HEADER HEIGHT// ==========>

   //========== MOBILE OFFSET MENU ==========>
   let bar = document.querySelectorAll(".bar, .menu-close, .mainmenu a");
   bar.forEach((btn) => {
      btn.addEventListener("click", () => {
         let menuWrap = document.querySelector(".mainmenu-wrap");
         menuWrap.classList.toggle("active");
      });
   });
   //========== MOBILE OFFSET MENU// ==========>

   //========== SET WINDOW HEIGHT FOR MOBILE SCREEN==========>
	let vh = window.innerHeight * 0.01;
	document.documentElement.style.setProperty('--vh', `${vh}px`);
   //========== SET WINDOW HEIGHT FOR MOBILE SCREEN// ==========>

   //========== FULLPAGE JS ==========>
   if ($(".fullpage").length != 0) {
      $(".fullpage").fullpage({
         autoScrolling: true,
         scrollHorizontally: true,
         sectionSelector: "section, footer",
         beforeLeave: function (origin, destination, direction, trigger) {
            let orindex = origin.index;
            let header = document.querySelector(".header-area");
            if (orindex == 0 && direction == "down") {
               header.classList.add("sticky");
            }
            if (orindex == 1 && direction == "up") {
               header.classList.remove("sticky");
            }
         },
      });
   }
   //========== FULLPAGE JS// ==========>

   //========== STICKY HEADER, BACK TO TOP ==========>
   const headerArea = document.querySelectorAll(".header-area");
   headerArea.forEach((area) => {
      let height;
      window.addEventListener("resize", () => {
         addHeaderHeight();
      });
      window.addEventListener("load", () => {
         addHeaderHeight();
      });
      function addHeaderHeight() {
			setTimeout(() => {
				height = area.clientHeight;
				document.documentElement.style.setProperty(
					"--header-h",
					height + "px"
				);
			}, 500);
      }
      window.addEventListener("scroll", () => {
         if (window.scrollY >= height) {
            area.classList.add("sticky");
         } else {
            area.classList.remove("sticky");
         }
      });
   });
   //========== STICKY HEADER, BACK TO TOP// ==========>
})(jQuery);
