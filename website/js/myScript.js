// Music playlist

const playlist = [
    {
        title: "High School in Jakarta",
        artist: "NIKI",
        file: "music/song1.mp3",
        cover: ""
    },
    {
        title: "santa doesn't know you like I do",
        artist: "Sabrina Carpenter",
        file: "music/song2.mp3",
        cover: ""
    },
    {
        title: "Sanctuary",
        artist: "Joji",
        file: "music/song3.mp3",
        cover: ""
    }
];

const audio = document.getElementById("backgroundMusic");
const vinyl = document.getElementById("vinyl");
const miniVinyl = document.getElementById("miniVinyl");

const songTitle = document.getElementById("songTitle");
const artistName = document.getElementById("artistName");
const musicStatus = document.getElementById("musicStatus");
const albumCover = document.getElementById("albumCover");
const vinylLabel = document.getElementById("vinylLabel");

const playButton = document.getElementById("playButton");
const playIcon = document.getElementById("playIcon");
const previousSong = document.getElementById("previousSong");
const nextSong = document.getElementById("nextSong");

const musicProgress = document.getElementById("musicProgress");
const currentTime = document.getElementById("currentTime");
const duration = document.getElementById("duration");

const volumeSlider = document.getElementById("volumeSlider");
const volumeValue = document.getElementById("volumeValue");
const volumeIcon = document.getElementById("volumeIcon");
const muteButton = document.getElementById("muteButton");

const musicPlayer = document.getElementById("musicPlayer");
const minimizePlayer = document.getElementById("minimizePlayer");
const expandPlayer = document.getElementById("expandPlayer");

let songIndex = 0;
let trackVersion = 0;

audio.volume = 0.35;

function loadSong(index) {

    trackVersion++;

    audio.pause();

    const song = playlist[index];

    songTitle.textContent = song.title;
    artistName.textContent = song.artist;

    audio.src = song.file;
    audio.load();

    albumCover.hidden = true;
    vinylLabel.hidden = false;
    albumCover.removeAttribute("src");

    if (song.cover) {
        albumCover.src = song.cover;
    }

    musicProgress.value = 0;
    currentTime.textContent = "0:00";
    duration.textContent = "0:00";

    updatePlayback(false, "READY TO PLAY");

}

albumCover.addEventListener("load", function () {

    albumCover.hidden = false;
    vinylLabel.hidden = true;

});

albumCover.addEventListener("error", function () {

    albumCover.hidden = true;
    vinylLabel.hidden = false;

});

async function playMusic() {

    const version = trackVersion;

    try {

        await audio.play();

    } catch (error) {

        if (
            version === trackVersion &&
            error.name !== "AbortError"
        ) {

            updatePlayback(false, "UNABLE TO PLAY SONG");

        }

    }

}

function pauseMusic() {

    audio.pause();

}

function updatePlayback(playing, status) {

    vinyl.classList.toggle("playing", playing);
    miniVinyl.classList.toggle("playing", playing);

    playIcon.className = playing
        ? "bi bi-pause-fill"
        : "bi bi-play-fill";

    playButton.setAttribute(
        "aria-label",
        playing ? "Pause music" : "Play music"
    );

    musicStatus.textContent = status;

}

playButton.addEventListener("click", function () {

    if (audio.paused) {
        playMusic();
    } else {
        pauseMusic();
    }

});

audio.addEventListener("playing", function () {

    updatePlayback(true, "NOW PLAYING");

});

audio.addEventListener("pause", function () {

    if (audio.paused && !audio.error) {
        updatePlayback(false, "PAUSED");
    }

});

audio.addEventListener("error", function () {

    updatePlayback(false, "MP3 UNAVAILABLE");

});

function nextTrack() {

    songIndex = (songIndex + 1) % playlist.length;

    loadSong(songIndex);
    playMusic();

}

function previousTrack() {

    songIndex =
        (songIndex - 1 + playlist.length) % playlist.length;

    loadSong(songIndex);
    playMusic();

}

nextSong.addEventListener("click", nextTrack);
previousSong.addEventListener("click", previousTrack);

audio.addEventListener("ended", nextTrack);

function formatTime(seconds) {

    if (!Number.isFinite(seconds)) {
        return "0:00";
    }

    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = Math.floor(seconds % 60);

    return minutes + ":" +
        String(remainingSeconds).padStart(2, "0");

}

function updateMusicProgress() {

    currentTime.textContent = formatTime(audio.currentTime);
    duration.textContent = formatTime(audio.duration);

    if (Number.isFinite(audio.duration) && audio.duration > 0) {

        musicProgress.value =
            (audio.currentTime / audio.duration) * 100;

    } else {

        musicProgress.value = 0;

    }

}

audio.addEventListener("loadedmetadata", updateMusicProgress);
audio.addEventListener("durationchange", updateMusicProgress);
audio.addEventListener("timeupdate", updateMusicProgress);

musicProgress.addEventListener("input", function () {

    if (Number.isFinite(audio.duration) && audio.duration > 0) {

        audio.currentTime =
            (Number(musicProgress.value) / 100) * audio.duration;

    }

});

function updateVolume() {

    const volume = audio.muted ? 0 : audio.volume;

    volumeSlider.value = volume;
    volumeValue.textContent = Math.round(volume * 100) + "%";

    if (volume === 0) {

        volumeIcon.className = "bi bi-volume-mute-fill";

    } else if (volume < 0.5) {

        volumeIcon.className = "bi bi-volume-down-fill";

    } else {

        volumeIcon.className = "bi bi-volume-up-fill";

    }

    muteButton.setAttribute(
        "aria-label",
        volume === 0 ? "Unmute music" : "Mute music"
    );

}

volumeSlider.addEventListener("input", function () {

    audio.muted = false;
    audio.volume = Number(volumeSlider.value);

    updateVolume();

});

muteButton.addEventListener("click", function () {

    if (audio.muted || audio.volume === 0) {

        if (audio.volume === 0) {
            audio.volume = 0.35;
        }

        audio.muted = false;

    } else {

        audio.muted = true;

    }

    updateVolume();

});

audio.addEventListener("volumechange", updateVolume);

function minimizeMusic(moveFocus = true) {

    musicPlayer.hidden = true;
    expandPlayer.hidden = false;

    if (moveFocus) {
        expandPlayer.focus();
    }

}

function expandMusic() {

    musicPlayer.hidden = false;
    expandPlayer.hidden = true;

    minimizePlayer.focus();

}

minimizePlayer.addEventListener("click", function () {

    minimizeMusic();

});

expandPlayer.addEventListener("click", expandMusic);

if (window.innerWidth <= 600) {
    minimizeMusic(false);
}

loadSong(songIndex);
updateVolume();

// Dark and default mode

const themeToggle = document.getElementById("themeToggle");
const themeIcon = document.getElementById("themeIcon");
const themeText = document.getElementById("themeText");

let savedTheme = "default";

try {

    savedTheme = localStorage.getItem("iggTheme") || "default";

} catch (error) {}

function applyTheme(theme) {

    const isDark = theme === "dark";

    document.body.classList.toggle("dark-mode", isDark);

    document.documentElement.setAttribute(
        "data-bs-theme",
        isDark ? "dark" : "light"
    );

    themeIcon.className = isDark
        ? "bi bi-sun"
        : "bi bi-moon-stars";

    themeText.textContent = isDark
        ? "Default Mode"
        : "Dark Mode";

    themeToggle.setAttribute(
        "aria-label",
        isDark ? "Switch to default mode" : "Switch to dark mode"
    );

}

applyTheme(savedTheme);

themeToggle.addEventListener("click", function () {

    const selectedTheme =
        document.body.classList.contains("dark-mode")
            ? "default"
            : "dark";

    applyTheme(selectedTheme);

    try {

        localStorage.setItem("iggTheme", selectedTheme);

    } catch (error) {}

});

const loader = document.getElementById("loader");
const loadingNumber = document.getElementById("loadingNumber");
const loadingProgress = document.getElementById("loadingProgress");

let progress = 0;

const loadingTimer = setInterval(function () {

    progress += 2;

    loadingNumber.textContent = progress + "%";
    loadingProgress.style.width = progress + "%";

    if (progress >= 100) {

        clearInterval(loadingTimer);

        setTimeout(function () {

            loader.classList.add("hide");

        }, 300);

    }

}, 25);

// Portfolio carousel

const slides = document.querySelectorAll(".portfolio-slide");
const carousel = document.getElementById("carousel");
const prevButton = document.getElementById("prevButton");
const nextButton = document.getElementById("nextButton");
const currentSlide = document.getElementById("currentSlide");
const dotsContainer = document.getElementById("dots");

let activeIndex = 0;

const totalSlides = slides.length;

for (let i = 0; i < totalSlides; i++) {

    const dot = document.createElement("button");

    dot.classList.add("dot");

    dot.setAttribute("aria-label", "Go to slide " + (i + 1));

    dot.addEventListener("click", function () {

        activeIndex = i;
        updateCarousel();

    });

    dotsContainer.appendChild(dot);

}

const dots = document.querySelectorAll(".dot");

function updateCarousel() {

    slides.forEach(function (slide, index) {

        slide.classList.remove(
            "active",
            "previous",
            "next",
            "far-left",
            "far-right"
        );

        const position =
            (index - activeIndex + totalSlides) % totalSlides;

        if (position === 0) {

            slide.classList.add("active");

        } else if (position === 1) {

            slide.classList.add("next");

        } else if (position === totalSlides - 1) {

            slide.classList.add("previous");

        } else if (position === 2) {

            slide.classList.add("far-right");

        } else {

            slide.classList.add("far-left");

        }

        const visible =
            position === 0 ||
            position === 1 ||
            position === totalSlides - 1;

        slide.tabIndex = visible ? 0 : -1;

        slide.setAttribute("aria-hidden", !visible);

    });

    currentSlide.textContent =
        String(activeIndex + 1).padStart(2, "0");

    dots.forEach(function (dot, index) {

        dot.classList.toggle(
            "active",
            index === activeIndex
        );

        dot.setAttribute(
            "aria-pressed",
            index === activeIndex
        );

    });

}

function nextSlide() {

    activeIndex = (activeIndex + 1) % totalSlides;

    updateCarousel();

}

function previousSlide() {

    activeIndex =
        (activeIndex - 1 + totalSlides) % totalSlides;

    updateCarousel();

}

nextButton.addEventListener("click", nextSlide);
prevButton.addEventListener("click", previousSlide);

let scrollLocked = false;

carousel.addEventListener("wheel", function (event) {

    if (event.ctrlKey) {
        return;
    }

    event.preventDefault();

    if (scrollLocked) {
        return;
    }

    const direction =
        Math.abs(event.deltaX) > Math.abs(event.deltaY)
            ? event.deltaX
            : event.deltaY;

    if (Math.abs(direction) < 10) {
        return;
    }

    scrollLocked = true;

    if (direction > 0) {

        nextSlide();

    } else {

        previousSlide();

    }

    setTimeout(function () {

        scrollLocked = false;

    }, 750);

}, { passive: false });

let startX = 0;
let isDragging = false;
let wasDragged = false;
let activePointer = null;

carousel.addEventListener("pointerdown", function (event) {

    if (!event.isPrimary || event.button !== 0) {
        return;
    }

    startX = event.clientX;
    isDragging = true;
    wasDragged = false;
    activePointer = event.pointerId;

});

window.addEventListener("pointerup", function (event) {

    if (!isDragging || event.pointerId !== activePointer) {
        return;
    }

    const distance = event.clientX - startX;

    if (distance < -50) {

        nextSlide();
        wasDragged = true;

    } else if (distance > 50) {

        previousSlide();
        wasDragged = true;

    }

    isDragging = false;
    activePointer = null;

    setTimeout(function () {

        wasDragged = false;

    }, 150);

});

window.addEventListener("pointercancel", function () {

    isDragging = false;
    activePointer = null;

});

slides.forEach(function (slide, index) {

    slide.addEventListener("click", function () {

        if (wasDragged) {
            return;
        }

        if (index === activeIndex) {

            openPanel(index);

        } else {

            activeIndex = index;
            updateCarousel();

        }

    });

});

// Portfolio information

const panelData = [

    `
    <p class="panel-label">01 / INTRODUCTION</p>

    <h1 class="panel-title" id="panelTitle">
        A little <em>about me.</em>
    </h1>

    <div class="row g-5 align-items-center">

        <div class="col-12 col-md-6">

            <img class="panel-image"
                src="images/profile.jpg"
                alt="My Profile Picture">

        </div>

        <div class="col-12 col-md-6 panel-text">

            <h2>Irene Grace A. Gabuyo</h2>

            <p>
                Hello! I am currently a Computer Science student
                at Asia Pacific College, specialising in
                Cybersecurity and Forensics.
            </p>

            <p>
                I enjoy learning and exploring different areas
                of technology, especially cybersecurity,
                programming and web development.
            </p>

            <p>
                Outside of academics, I enjoy singing,
                watching crime series and playing games.
                I believe that learning is a continuous journey,
                and there is always something new to discover.
            </p>

            <p>
                This website is a little collection of who I am,
                what I enjoy and everything I aspire to become.
            </p>

        </div>

    </div>
    `,

    `
    <p class="panel-label">02 / MY JOURNEY</p>

    <h1 class="panel-title" id="panelTitle">
        Education &amp; <em>Achievements.</em>
    </h1>

    <div class="row g-4">

        <div class="col-12 col-md-6">

            <div class="card detail-card h-100">

                <span>COLLEGE / PRESENT</span>

                <h2>Asia Pacific College</h2>

                <p>
                    Bachelor of Science in Computer Science,
                    specialising in Cybersecurity and Forensics.
                </p>

            </div>

        </div>

        <div class="col-12 col-md-6">

            <div class="card detail-card h-100">

                <span>SENIOR HIGH SCHOOL</span>

                <h2>STI Global City</h2>

                <p>Information Technology Strand.</p>

            </div>

        </div>

        <div class="col-12 col-md-6">

            <div class="card detail-card h-100">

                <span>JUNIOR HIGH SCHOOL</span>

                <h2>Benigno "Ninoy" S. Aquino High School</h2>

                <p>
                    An important part of my academic journey
                    and personal development.
                </p>

            </div>

        </div>

        <div class="col-12 col-md-6">

            <div class="card detail-card h-100">

                <span>PERSONAL DEVELOPMENT</span>

                <h2>Leadership &amp; Creativity</h2>

                <p>
                    Throughout my academic journey,
                    I have developed my leadership,
                    communication and creative skills
                    through different school activities.
                </p>

            </div>

        </div>

    </div>
    `,

    `
    <p class="panel-label">03 / WHAT I DO</p>

    <h1 class="panel-title" id="panelTitle">
        Technology meets <em>creativity.</em>
    </h1>

    <div class="row g-4">

        <div class="col-12 col-sm-6 col-lg-4">

            <div class="card detail-card h-100">

                <span>01 / WEB DEVELOPMENT</span>

                <h2>HTML</h2>

                <p>
                    Creating the structure and content of websites.
                </p>

            </div>

        </div>

        <div class="col-12 col-sm-6 col-lg-4">

            <div class="card detail-card h-100">

                <span>02 / WEB DESIGN</span>

                <h2>CSS</h2>

                <p>
                    Designing responsive layouts using
                    Flexbox, Grid and styling techniques.
                </p>

            </div>

        </div>

        <div class="col-12 col-sm-6 col-lg-4">

            <div class="card detail-card h-100">

                <span>03 / INTERACTIVITY</span>

                <h2>JavaScript</h2>

                <p>
                    Creating interactive and dynamic
                    website features.
                </p>

            </div>

        </div>

        <div class="col-12 col-sm-6 col-lg-4">

            <div class="card detail-card h-100">

                <span>04 / PROGRAMMING</span>

                <h2>Java</h2>

                <p>
                    Learning programming fundamentals
                    and object-oriented programming.
                </p>

            </div>

        </div>

        <div class="col-12 col-sm-6 col-lg-4">

            <div class="card detail-card h-100">

                <span>05 / SPECIALISATION</span>

                <h2>Cybersecurity</h2>

                <p>
                    Exploring information security
                    and digital forensics concepts.
                </p>

            </div>

        </div>

        <div class="col-12 col-sm-6 col-lg-4">

            <div class="card detail-card h-100">

                <span>06 / COLLABORATION</span>

                <h2>GitHub</h2>

                <p>
                    Working with repositories,
                    branches, commits and pull requests.
                </p>

            </div>

        </div>

        <div class="col-12 col-sm-6 col-lg-4">

            <div class="card detail-card h-100">

                <span>07 / FRAMEWORK</span>

                <h2>Bootstrap</h2>

                <p>
                    Building responsive websites using
                    Bootstrap components and its grid system.
                </p>

            </div>

        </div>

    </div>
    `,

    `
    <p class="panel-label">04 / BEYOND THE CLASSROOM</p>

    <h1 class="panel-title" id="panelTitle">
        The things <em>I enjoy.</em>
    </h1>

    <div class="row g-4">

        <div class="col-12 col-md-4 gallery-item">

            <div class="gallery-image">

                <img src="https://images.unsplash.com/photo-1516280440614-37939bbacd81?w=800&q=85"
                    alt="Singing">

            </div>

            <h3>Singing</h3>

            <p>
                Music is one of my favourite ways
                to express myself.
            </p>

        </div>

        <div class="col-12 col-md-4 gallery-item">

            <div class="gallery-image">

                <img src="https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=800&q=85"
                    alt="Cinema">

            </div>

            <h3>Crime Series</h3>

            <p>
                I enjoy watching crime series,
                mysteries and investigative stories.
            </p>

        </div>

        <div class="col-12 col-md-4 gallery-item">

            <div class="gallery-image">

                <img src="https://images.unsplash.com/photo-1493711662062-fa541adb3fc8?w=800&q=85"
                    alt="Gaming">

            </div>

            <h3>Playing Games</h3>

            <p>
                Gaming is one of the activities
                I enjoy during my free time.
            </p>

        </div>

    </div>
    `,

    `
    <p class="panel-label">05 / THE FUTURE</p>

    <h1 class="panel-title" id="panelTitle">
        Everything I <em>aspire to be.</em>
    </h1>

    <div class="row g-5 align-items-center">

        <div class="col-12 col-md-6">

            <img class="panel-image"
                src="images/dream.jpg"
                alt="My Dream Motorcycle">

        </div>

        <div class="col-12 col-md-6 panel-text">

            <h2>My Goals in Life</h2>

            <p>
                I want to build a future where I can pursue
                my interests, grow professionally and
                provide a comfortable life for my family.
            </p>

            <ol>

                <li>Finish my college studies.</li>

                <li>Become successful in Computer Science.</li>

                <li>Build a career in cybersecurity.</li>

                <li>Achieve financial stability.</li>

                <li>Support my family.</li>

                <li>Own my dream motorcycle someday.</li>

            </ol>

        </div>

    </div>
    `

];

const infoPanel = document.getElementById("infoPanel");
const panelContent = document.getElementById("panelContent");

const portfolioModal = new bootstrap.Modal(infoPanel);

let previousFocus = null;

function openPanel(index) {

    previousFocus = document.activeElement;

    panelContent.innerHTML = panelData[index];

    infoPanel.querySelector(".modal-body").scrollTop = 0;

    portfolioModal.show();

}

infoPanel.addEventListener("hidden.bs.modal", function () {

    if (previousFocus) {
        previousFocus.focus();
    }

});

document.addEventListener("keydown", function (event) {

    if (
        infoPanel.classList.contains("show") ||
        event.target.closest("input, .music-player, .mini-player")
    ) {
        return;
    }

    if (event.key === "ArrowRight") {

        event.preventDefault();
        nextSlide();

    } else if (event.key === "ArrowLeft") {

        event.preventDefault();
        previousSlide();

    }

});

// Custom sparkle cursor

const sparkleCursor = document.getElementById("sparkleCursor");

const mouseDevice = window.matchMedia(
    "(hover: hover) and (pointer: fine)"
);

const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
);

function hideSparkle() {

    document.body.classList.remove("custom-cursor");

    sparkleCursor.classList.remove(
        "visible",
        "hover",
        "click"
    );

}

document.addEventListener("pointermove", function (event) {

    if (
        !mouseDevice.matches ||
        reducedMotion.matches ||
        event.pointerType !== "mouse"
    ) {

        hideSparkle();
        return;

    }

    document.body.classList.add("custom-cursor");

    sparkleCursor.classList.add("visible");

    sparkleCursor.style.left = event.clientX + "px";
    sparkleCursor.style.top = event.clientY + "px";

    sparkleCursor.classList.toggle(
        "hover",
        Boolean(
            event.target.closest(
                "button, a, input, .portfolio-slide"
            )
        )
    );

});

document.addEventListener("pointerdown", function (event) {

    if (
        mouseDevice.matches &&
        !reducedMotion.matches &&
        event.pointerType === "mouse"
    ) {

        sparkleCursor.classList.add("click");

    }

});

document.addEventListener("pointerup", function () {

    sparkleCursor.classList.remove("click");

});

document.addEventListener("pointercancel", hideSparkle);

document.documentElement.addEventListener(
    "pointerleave",
    hideSparkle
);

window.addEventListener("blur", hideSparkle);

mouseDevice.addEventListener("change", hideSparkle);

reducedMotion.addEventListener("change", hideSparkle);

updateCarousel();
