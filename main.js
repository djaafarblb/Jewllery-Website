(function ($) {
  "use strict";

  new WOW().init();

  //navbar cart
  $(".cart_link > a").on("click", function () {
    $(".mini_cart").addClass("active");
  });

  $(".mini_cart_close > a").on("click", function () {
    $(".mini_cart").removeClass("active");
  });

  //sticky navbar

  $(window).on("scroll", function () {
    var scrol = $(window).scrollTop();
    if (scrol < 100) {
      $(".sticky-header").removeClass("sticky");
    } else {
      $(".sticky-header").addClass("sticky");
    }
  });

  // background images

  function dataBackgroundImages() {
    $("[data-bgimg]").each(function () {
      var bgImgUrl = $(this).data("bgimg");
      $(this).css({
        "background-image": "url(" + bgImgUrl + ")",
      });
    });
  }

  $(window).on("load", function () {
    dataBackgroundImages();
  });

  //for carousel slider of the slider section
  $(".slider_area").owlCarousel({
    animateOut: "fadeOut",
    autoplay: true,
    loop: true,
    nav: false,
    autoplayTimeout: 6000,
    items: 1,
    dots: true,
  });

  /// product colimn responsive

// Blog section initialization
$(".blog_column3").owlCarousel({
  autoplay: true,
  loop: true,
  nav: true,
  autoplayTimeout: 5000,
  items: 3,
  dots: false,
  margin: 30,
  navText: [
      '<ion-icon name="arrow-back-outline"></ion-icon>',
      '<ion-icon name="arrow-forward-outline"></ion-icon>'
  ],
  responsiveClass: true,
  responsive: {
      0: {
          items: 1
      },
      768: {
          items: 2
      },
      992: {
          items: 3
      }
  }
});



  // for tooltrip 
  $('[data-toggle="tooltrip"]').tooltrip();

  //tooltrip active 
  $(".action_links ul li a, .quick_button a").tooltrip({
    animated:"fade",
    placement:"top",
    container: "body",
  });

  $(".product_row1").slick({
    centerMode: true,
    centerPadding: "0",
    slidesToShow : 5,
    arrows : true,
    prevArrow : '<button class="prev_arrow"> <ion-icon name="arrow-back-outline"></ion-icon> </button>',
    nextArrow : '<button class="next_arrow"> <ion-icon name="arrow-forward-outline"></ion-icon> </button>',
    responsive : [
      {
        breakpoints :400,
        settings : {
          slidesToShow: 1,
          slidesToScroll : 1,
        },
      },
      {
        breakpoints :768,
        settings : {
          slidesToShow: 2,
          slidesToScroll : 2,
        },
      },
      {
        breakpoints :992,
        settings : {
          slidesToShow: 2,
          slidesToScroll : 3,
        },
      },
      {
        breakpoints :1200,
        settings : {
          slidesToShow: 4,
          slidesToScroll : 4,
        },
      },
    ],
  });

  // blog section 
  $(".blog_column3").owlCarousel({
    autoplay:true,
    loop:true,
    nav:true,
    autoplayTimeout:5000,
    items:3,
    dots:false,
    margin:30,
    navText:[
      '<ion-icon name="arrow-back-outline" class="arrow-back"></ion-icon>',
      '<ion-icon name="arrow-forward-outline" class="arrow-forward"></ion-icon>',
    ] ,
    responsiveClass : true,
    responsive:{
      0:{
        items:1,
      },
      768:{
        items:2,
      },
      992:{
        items:3,
      },
    }
  });

  //navactive responsive
  $(".product_navactive").owlCarousel({
    autoplay:false,
    loop:true,
    nav:true,
    items:4,
    dots:false,
    navText:[
      '<ion-icon name="arrow-back-outline" class="arrow-back"></ion-icon>',
      '<ion-icon name="arrow-forward-outline" class="arrow-forward"></ion-icon>',
    ],
    responsiveClass:true,
    responsive:{
      0:{
        items:1,
      },
      250:{
        items:2,
      },
      480:{
        items:3,
      },
      768:{
        items:4,
      },
    },
  });

  $(".modal").on("shown.bs.modal", function(e){
    $(".product_navactive").resize();
  });
  $(".product_navactive a").on("click",function(e){
    e.preventDefault();
    var $href = $(this).attr("href");
    $(".product-details.large .tab-pane").removeClass("active show");
    $(".product-details.large " + $href).addClass("active show")
  });

})(jQuery);
