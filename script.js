
// ==================================
// FOR PII - ENTRANCE PAGE
// ==================================


// 1. GENERATE BACKGROUND STARS

const starContainer = document.getElementById("stars");

for (let i = 0; i < 130; i++) {

    const star = document.createElement("div");

    star.classList.add("star");

    const size = Math.random() * 3 + 1;

    star.style.width = size + "px";
    star.style.height = size + "px";

    star.style.left = Math.random() * 100 + "%";
    star.style.top = Math.random() * 100 + "%";

    star.style.animationDuration =
        (Math.random() * 3 + 2) + "s";

    star.style.animationDelay =
        Math.random() * 4 + "s";

    starContainer.appendChild(star);

}


// 2. PASSWORD SYSTEM

const form = document.getElementById("passwordForm");

const passwordInput = document.getElementById("password");

const errorMessage = document.getElementById("errorMessage");

const mainContent = document.getElementById("mainContent");

const successScreen = document.getElementById("successScreen");

const unlockBtn = document.getElementById("unlockBtn");


form.addEventListener("submit", function(event) {

    event.preventDefault();

    const enteredPassword =
        passwordInput.value.trim().toLowerCase();


    // CORRECT PASSWORD

    if (enteredPassword === "pii") {

        errorMessage.textContent = "";

        unlockBtn.disabled = true;

        passwordInput.disabled = true;

        mainContent.style.transition = "1s ease";

        mainContent.style.opacity = "0";

        mainContent.style.transform = "scale(0.9)";


        // SUCCESS ANIMATION

        setTimeout(function() {

            successScreen.classList.add("active");

        }, 500);


        // GO TO NEXT PAGE

        setTimeout(function() {

            window.location.href = "flowers.html";

        }, 3000);

    }


    // WRONG PASSWORD

    else {

        errorMessage.textContent =
            "You're not my Priyanshii...";

        passwordInput.value = "";

        passwordInput.classList.remove("shake");

        void passwordInput.offsetWidth;

        passwordInput.classList.add("shake");

    }

});
