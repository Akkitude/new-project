// back to top started
var btn = $("#scrollToTopBtn");

$(window).scroll(function () {
  if ($(window).scrollTop() > 300) {
    btn.addClass("show");
  } else {
    btn.removeClass("show");
  }
});

btn.on("click", function (e) {
  e.preventDefault();
  $("html, body").animate({ scrollTop: 0 }, "300");
});
// back to top ended

// testimonial text see more button after 100 letters start
$(document).ready(function () {
  $(".testimonials-item-wrapper").each(function () {
    var cardContent = $(this).find(".testimonialSentence");
    var content = cardContent.text();
    if (content.length > 190) {
      cardContent.text(content.substring(0, 190) + "...");
      cardContent.append(
        '<a href="" class="see-more-button" target="_blank"> See more</a>'
      );
    }
  });

  $(".see-more-button").on("click", function () {
    var content = $(this).parent().text();
    $(this)
      .parent()
      .text(content.substring(0, content.length - 4)); // Removing "See more" text
  });
});

// testimonial text see more button after 100 letters end

// sticky navbar started here
$(window).scroll(function () {
  if ($(this).scrollTop() > 300) {
    $(".akash-header").addClass("sticky-menu");
  } else {
    $(".akash-header").removeClass("sticky-menu");
  }
});
// sticky navbar ended here
AOS.init();
// toggle mobile search started
$(document).ready(function () {
  $("#mob-top-search-btn").click(function () {
    $(".search-container").toggleClass("active");
  });
});
// toggle mobile search ended

// tooltip
$(function () {
  $('[data-toggle="tooltip"]').tooltip();
});

// read more read less
$(document).ready(function () {
  var content = $(".content");
  var readMoreBtn = $(".read-more");
  var readLessBtn = $(".read-less");

  // Check if content has more than 10 words
  if (content.text().split(" ").length > 10) {
    readMoreBtn.show();
  }

  // Read More Button Click Event
  readMoreBtn.on("click", function () {
    content.css("max-height", "none");
    readMoreBtn.hide();
    readLessBtn.show();
  });

  // Read Less Button Click Event
  readLessBtn.on("click", function () {
    content.css("max-height", "100px"); // Adjust this value to match the initial height
    readLessBtn.hide();
    readMoreBtn.show();
  });
});

// youtube swiper started here
var swiper = new Swiper(".AkashYoutubeSwiper", {
  spaceBetween: 30,
  centeredSlides: true,
  autoplay: {
    delay: 10000,
    disableOnInteraction: false,
  },
  pagination: {
    el: ".swiper-pagination",
    clickable: true,
  },
});
// youtube swiper ended here

// special offer started here
var swiper = new Swiper(".AkashOfferSwiper", {
  spaceBetween: 30,
  centeredSlides: true,
  autoplay: {
    delay: 1000,
    disableOnInteraction: false,
  },
  pagination: {
    el: ".swiper-pagination",
    clickable: true,
  },
});
// special offer ended here

// product combo swiper started here
var swiper = new Swiper(".AkashComboSwiper", {
  slidesPerView: 1,
  spaceBetween: 30,
  centeredSlides: true,
  loop: true,
  autoplay: {
    delay: 700,
    disableOnInteraction: false,
  },
  pagination: {
    el: ".swiper-pagination",
    clickable: true,
  },
});
// product combo swiper ended here

// Product Swiper started here
var swiper = new Swiper(".AkashProductSwiper", {
  slidesPerView: 1,
  spaceBetween: 10,
  // autoplay: {
  //   delay: 2500,
  //   disableOnInteraction: false,
  // },
  pagination: {
    el: ".swiper-pagination",
    clickable: true,
  },
  navigation: {
    nextEl: ".swiper-button-next",
    prevEl: ".swiper-button-prev",
  },
  breakpoints: {
    300: {
      slidesPerView: 2,
      spaceBetween: 20,
    },
    640: {
      slidesPerView: 2,
      spaceBetween: 20,
    },
    768: {
      slidesPerView: 3,
      spaceBetween: 40,
    },
    1024: {
      slidesPerView: 4,
      spaceBetween: 50,
    },
  },
});
// Product Swiper ended here

// Faculty Swiper started here
var swiper = new Swiper(".AkashFacultytSwiper", {
  slidesPerView: 1,
  spaceBetween: 10,
  autoplay: {
    delay: 2500,
    disableOnInteraction: false,
  },
  pagination: {
    el: ".swiper-pagination",
    clickable: true,
  },
  navigation: {
    nextEl: ".swiper-button-next",
    prevEl: ".swiper-button-prev",
  },
  breakpoints: {
    640: {
      slidesPerView: 2,
      spaceBetween: 20,
    },
    768: {
      slidesPerView: 3,
      spaceBetween: 40,
    },
    1024: {
      slidesPerView: 5,
      spaceBetween: 50,
    },
  },
});
// Faculty Swiper ended here

// Testimonials Swiper started here
var swiper = new Swiper(".AkashTestimonialstSwiper", {
  slidesPerView: 1,
  spaceBetween: 10,
  autoplay: {
    delay: 2500,
    disableOnInteraction: false,
  },
  pagination: {
    el: ".swiper-pagination",
    clickable: true,
  },
  navigation: {
    nextEl: ".swiper-button-next",
    prevEl: ".swiper-button-prev",
  },
  breakpoints: {
    640: {
      slidesPerView: 1,
      spaceBetween: 20,
    },
    768: {
      slidesPerView: 2,
      spaceBetween: 40,
    },
    1024: {
      slidesPerView: 2,
      spaceBetween: 50,
    },
  },
});
// Testimonials Swiper ended here

// menu started here
$(document).ready(function () {
  // Handle hover event for screens larger than 1024 pixels
  if ($(window).width() > 1024) {
    $(".core-menu li").hover(
      function () {
        $(this).children("ul").slideDown("fast");
      },
      function () {
        $("ul", this).slideUp("fast");
      }
    );
  }

  // Handle click event for screens less than 1024 pixels
  if ($(window).width() <= 1024) {
    $(".core-menu li").click(function () {
      // Hide all other open submenus
      $(".core-menu li > ul").not($(this).children("ul")).slideUp("fast");

      // Toggle the display state of the clicked submenu
      var ul = $(this).children("ul");
      ul.slideToggle("fast");
    });
  }

  //this feature only show on 600px device width
  $(".hamburger-menu").click(function () {
    $(".burger-1, .burger-2, .burger-3").toggleClass("open");
    $(".core-menu").slideToggle("fast");
  });
});

// menu ended here

// demo lecture started here
// Show the first tab and hide the rest
$("#tabs-nav li:first-child").addClass("active");
$(".tab-content").hide();
$(".tab-content:first").show();

// Click function
$("#tabs-nav li").click(function () {
  $("#tabs-nav li").removeClass("active");
  $(this).addClass("active");
  $(".tab-content").hide();

  var activeTab = $(this).find("a").attr("href");
  $(activeTab).fadeIn();
  return false;
});
// demo lecture ended here

// index-top-course tab started
$(".cus-tab").on("click", function (evt) {
  evt.preventDefault();
  $(this).toggleClass("active");
  var sel = this.getAttribute("data-toggle-target");
  $(".cus-tab-content").removeClass("active").filter(sel).addClass("active");
});
// index-top-course tab ended

// add class on click
$(".product-search-1 button").on("click", function () {
  $(this).addClass("active").siblings().removeClass("active");
});

// add class on click
$(".product-search-2 button").on("click", function () {
  $(this).addClass("active").siblings().removeClass("active");
});

// offer end start here
// Set the target date and time (change this to your desired countdown date)
const targetDate = new Date("2024-01-26T23:59:59").getTime();

// Update the countdown every second
const countdownInterval = setInterval(function () {
  const now = new Date().getTime();
  const timeLeft = targetDate - now;

  if (timeLeft <= 0) {
    clearInterval(countdownInterval);
    $("#countdown").html("Countdown expired!");
  } else {
    const days = Math.floor(timeLeft / (1000 * 60 * 60 * 24));
    const hours = Math.floor(
      (timeLeft % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)
    );
    const minutes = Math.floor((timeLeft % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((timeLeft % (1000 * 60)) / 1000);

    $("#days").text(days);
    $("#hours").text(hours);
    $("#minutes").text(minutes);
    $("#seconds").text(seconds);
  }
}, 1000);
// offer end ended here

// add class in free resource
$(".cus-tab").on("click", function () {
  $(this).addClass("active").siblings().removeClass("active");
});

// order tab started
$(".cus-tab-order").on("click", function (evt) {
  evt.preventDefault();
  $(this).toggleClass("active");
  var sel = this.getAttribute("data-toggle-target");
  $(".cus-tab-order-content")
    .removeClass("active")
    .filter(sel)
    .addClass("active");
});
// order tab ended

// add class in my profile order
$(".cus-tab-order").on("click", function () {
  $(this).addClass("active").siblings().removeClass("active");
});

// test tab started
$(".cus-tab-test").on("click", function (evt) {
  evt.preventDefault();
  $(this).toggleClass("active");
  var sel = this.getAttribute("data-toggle-target");
  $(".cus-tab-test-content")
    .removeClass("active")
    .filter(sel)
    .addClass("active");
});
// test tab ended

// add class in my profile test
$(".cus-tab-test").on("click", function () {
  $(this).addClass("active").siblings().removeClass("active");
});

// counter started
var counted = 0;
$(window).scroll(function () {
  var oTop = $("#counter").offset().top - window.innerHeight;
  if (counted == 0 && $(window).scrollTop() > oTop) {
    $(".count").each(function () {
      var $this = $(this),
        countTo = $this.attr("data-count");
      $({
        countNum: $this.text(),
      }).animate(
        {
          countNum: countTo,
        },

        {
          duration: 2000,
          easing: "swing",
          step: function () {
            $this.text(Math.floor(this.countNum));
          },
          complete: function () {
            $this.text(this.countNum);
          },
        }
      );
    });
    counted = 1;
  }
});
// counter ended

// homr profile add remove class start

$(document).ready(function () {
  // Add class when button is clicked
  $("#profile-wrapper").on("click", function (event) {
    event.stopPropagation(); // Prevent the click event from reaching the document
    $(".home-profile-list-container").toggleClass("logged-in");
  });
  // Remove class when anywhere else on the screen is clicked
  $(document).on("click", function (event) {
    if (
      !$(event.target).closest(".home-profile-list-container").length &&
      !$(event.target).is("#profile-wrapper")
    ) {
      $(".home-profile-list-container").removeClass("logged-in");
    }
  });
});
// homr profile add remove class end

// on click search  show suggestion box started
var searchInput = document.getElementById("searchInput");
var suggestionBox = document.getElementById("suggestionBox");

searchInput.addEventListener("input", function () {
  if (searchInput.value !== "") {
    suggestionBox.classList.add("show");
  } else {
    suggestionBox.classList.remove("show");
  }
});

document.addEventListener("click", function (event) {
  var suggestionBox = document.getElementById("suggestionBox");
  if (!suggestionBox.contains(event.target)) {
    suggestionBox.classList.remove("show");
  }
});

// on click search  show suggestion box ended

// sweet alert started
document.getElementById("b3").onclick = function () {
  swal("Awesome!", "form submitted successfully !", "success");
};
// sweet alert ended

// Fancybox Configuration started
$('[data-fancybox="gallery"]').fancybox({
  buttons: ["slideShow", "thumbs", "zoom", "fullScreen", "share", "close"],
  loop: false,
  protect: true,
});
// Fancybox Configuration ended
