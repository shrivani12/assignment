
$(document).ready(function() {

    // Home page animation
    $(".hero-content").hide().fadeIn(1200);

    // Profile animation
    $(".hero-image").hide().fadeIn(1800);

    // Cards animation
    $(".card").each(function(index) {
        $(this).hide().delay(index * 200).fadeIn(700);
    });

    // Navigation hover effect
    $("nav a").hover(
        function() {
            $(this).css("color", "#7655e8");
        },
        function() {
            if (!$(this).hasClass("active")) {
                $(this).css("color", "#333");
            }
        }
    );

    // Automatic footer year
    $(".year").text(new Date().getFullYear());

    // Contact form validation and demo response
    $("#contactForm").submit(function(event) {

        event.preventDefault();

        let name = $("#name").val().trim();
        let email = $("#email").val().trim();
        let message = $("#message").val().trim();

        if (name === "" || email === "" || message === "") {
            $("#result").text("Please fill all the fields.");
            return;
        }

        $("#result").text(
            "Thank you, " + name + "! Your message has been submitted."
        );

        this.reset();

    });

});
