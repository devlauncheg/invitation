const preloader = document.getElementById("preloader");
const seal = document.getElementById("openSeal");
const envelope = document.querySelector(".envelope");
const openingScreen = document.getElementById("opening-screen");
const mainContent = document.getElementById("main-content");
const music = document.getElementById("bgMusic");

/* PRELOADER */
window.addEventListener("load", () => {
    setTimeout(() => {
        preloader.style.opacity = "0";

        setTimeout(() => {
            preloader.style.display = "none";
        }, 800);

    }, 1500);
});

/* OPEN INVITATION */
seal.addEventListener("click", () => {

    
if (music) {

    music.volume = 0;

    music.play().catch(() => {});

    let volume = 0;

    const fadeMusic = setInterval(() => {

        volume += 0.02;

        if (volume >= 0.35) {

            volume = 0.35;

            clearInterval(fadeMusic);

        }

        music.volume = volume;

    }, 120);

}



    /* اختفاء الظرف */
    envelope.style.transition = "all 0.9s ease";
    envelope.style.transform = "scale(0.85)";
    envelope.style.opacity = "0";

    openingScreen.style.transition = "all 1s ease";

    setTimeout(() => {

        openingScreen.style.opacity = "0";

        setTimeout(() => {

            openingScreen.style.display = "none";

            mainContent.style.display = "block";

            mainContent.style.opacity = "0";
            mainContent.style.transform = "translateY(40px)";

            requestAnimationFrame(() => {
                mainContent.style.transition = "all 1.2s ease";
                mainContent.style.opacity = "1";
                mainContent.style.transform = "translateY(0)";
            });

            window.scrollTo({
                top: 0,
                behavior: "instant"
            });

            /* Auto Scroll */
            setTimeout(() => {

                document.querySelector(".invitation-section")
                    .scrollIntoView({
                        behavior: "smooth"
                    });

            }, 4000);

        }, 900);

    }, 800);

});

/* COUNTDOWN */

const weddingDate = new Date("August 21, 2026 17:00:00").getTime();

function updateCountdown() {

    const now = new Date().getTime();

    const distance = weddingDate - now;

    if (distance < 0) {

        document.querySelector(".countdown").innerHTML =
            "<h2>تم عقد القران ❤️</h2>";

        return;

    }

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));

    const hours = Math.floor(
        (distance % (1000 * 60 * 60 * 24)) /
        (1000 * 60 * 60)
    );

    const minutes = Math.floor(
        (distance % (1000 * 60 * 60)) /
        (1000 * 60)
    );

    const seconds = Math.floor(
        (distance % (1000 * 60)) /
        1000
    );

    document.getElementById("days").textContent = days;
    document.getElementById("hours").textContent = hours;
    document.getElementById("minutes").textContent = minutes;
    document.getElementById("seconds").textContent = seconds;

}

updateCountdown();

setInterval(updateCountdown, 1000);