let menuIcon = document.getElementById("menuIcon");
let navLinks = document.getElementById("navLinks");

menuIcon.addEventListener("click", function() {
    navLinks.classList.toggle("active");
});

document.querySelectorAll(".nav-links a").forEach(function(link) {
    link.addEventListener("click", function() {
        navLinks.classList.remove("active");
    });
});

let reviews = [
    {
        text: "The best burger in town! Very delicious.",
        name: "Ahmed Mohamed",
        image: "./images/gana1.jpeg"
    },
    {
        text: "Amazing food and excellent service!",
        name: "Sara Ali",
        image: "./images/gana2.jpeg"
    },
    {
        text: "Delicious taste and great atmosphere!",
        name: "Omar Hassan",
        image: "./images/gana3.jpeg"
    },
    {
        text: "Fresh ingredients and wonderful burgers!",
        name: "Mona Ali",
        image: "./images/gana4.jpeg"
    }
];

let index = 0;

function showReview() {

    document.getElementById("reviewText").innerText = reviews[index].text;
    document.getElementById("customerName").innerText = reviews[index].name;
    document.getElementById("image").src = reviews[index].image;
}

document.getElementById("nextBtn").addEventListener("click", function() {

    index++;

    if(index >= reviews.length) {
        index = 0;
    }

    showReview();
});

document.getElementById("prevBtn").addEventListener("click", function() {

    index--;

    if(index < 0) {
        index = reviews.length - 1;
    }

    showReview();
});


showReview();

let form = document.getElementById("bookingForm");

form.addEventListener("submit", function(event) {

    event.preventDefault();

    let inputs = form.querySelectorAll("input, select");
    let message = document.getElementById("formMessage");

    let empty = false;

    inputs.forEach(function(input) {

        if(input.value.trim() === "") {
            empty = true;
        }

    });

    if(empty) {

        message.innerText = "Please fill in all fields!";
        message.style.color = "red";

    }

    else if(!form.querySelector('input[type="email"]').checkValidity()) {

        message.innerText = "Please enter a valid email!";
        message.style.color = "red";

    }

    else {

        message.innerText = "Thank you! Your reservation has been received.";
        message.style.color = "green";

        form.reset();

    }

});