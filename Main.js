let images = [
    "Assembly1.jpg",
    "tie.jpg",
    "Matricj.jpg",
    "sport.jpg"
];

let index = 0;

function changeBackground() {
    let slide = document.querySelector(".slideshow");
   if(!slide) return;
    slide.style.backgroundImage = `url('${images[index]}')`;

    index++;

    if (index >= images.length) {
        index = 0;
    }
}

// start slideshow
changeBackground();
setInterval(changeBackground, 4000);

//Registration form code

document.addEventListener("DOMContentLoaded", function () {

    const form = document.getElementById("registrationForm");

    if (!form) return; // prevents crash if page has no form

    form.addEventListener("submit", function (e) {
        e.preventDefault();

        const data = {
            name: document.getElementById("name").value,
            surname: document.getElementById("surname").value,
            id_number: document.getElementById("id").value,
            gender: document.getElementById("Gender").value,
            dob: document.getElementById("dot").value,
            age: document.getElementById("Age").value,
            email: document.getElementById("Email").value,
            username: document.getElementById("Username").value,
            password: document.getElementById("Password").value
        };

        fetch("http://localhost:3000/register", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(data)
        })
        .then(response => response.text())
        .then(message => {
            alert(message);
        })
        .catch(error => {
            console.log(error);
        });
    });

});