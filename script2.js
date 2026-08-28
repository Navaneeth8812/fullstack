const background = document.querySelector('.pixel-background');

for (let i = 0; i < 80; i++) {
        const pixel = document.createElement('div');

        pixel.classList.add('pixel');

        pixel.style.left = Math.random() * 100 + 'vw';
        pixel.style.top = Math.random() * 100 + 'vh';

        pixel.style.animationDuration =
            (5 + Math.random() * 8) + 's';

        pixel.style.animationDelay =
            Math.random() * 8 + 's';

        background.appendChild(pixel);
    }

const music = document.getElementById("bgMusic");
const musicBtn = document.getElementById("music-btn");

musicBtn.addEventListener("click", () => {

    if (music.paused) {
        music.play();
        musicBtn.textContent = "♫ PAUSE";
    } else {
        music.pause();
        musicBtn.textContent = "♫ PLAY";
    }

});

