$('.owl-carousel').owlCarousel({
    loop: true,
    nav: true,
    dots: false,
    margin: 8,
    autoplay: true,
    autoplayTimeout: 5000,
    responsive: {
        0: {
            items: 1,
            nav: true,
        },
        600: {
            items: 3,
            nav: true,
        },
        1000: {
            items: 3,
            nav: true,
        }
    }
})