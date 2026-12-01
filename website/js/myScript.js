

// ==============================
// DARK MODE AND DEFAULT MODE
// ==============================

const themeToggle = document.getElementById("themeToggle");
const themeIcon = document.getElementById("themeIcon");
const themeText = document.getElementById("themeText");


// Retrieve Saved Theme

let savedTheme = "default";

try {
    savedTheme = localStorage.getItem("iggTheme") || "default";
} catch (error) {
    savedTheme = "default";
}


// Apply Website Theme

function applyWebsiteTheme(theme) {

    if (theme === "dark") {

        document.body.classList.add("dark-mode");

        themeIcon.textContent = "☀";

        themeText.textContent = "Default Mode";

        themeToggle.setAttribute(
            "aria-label",
            "Switch to default mode"
        );

    } else {

        document.body.classList.remove("dark-mode");

        themeIcon.textContent = "☾";

        themeText.textContent = "Dark Mode";

        themeToggle.setAttribute(
            "aria-label",
            "Switch to dark mode"
        );

    }

}


// Apply Theme When Website Opens

applyWebsiteTheme(savedTheme);


// Switch Website Theme

themeToggle.addEventListener("click", function () {

    let selectedTheme;

    if (document.body.classList.contains("dark-mode")) {

        selectedTheme = "default";

    } else {

        selectedTheme = "dark";

    }

    applyWebsiteTheme(selectedTheme);

    // Save User Preference

    try {

        localStorage.setItem("iggTheme", selectedTheme);

    } catch (error) {

        // Theme can still work without local storage.

    }

});


// ==============================
// LOADING SCREEN
// ==============================

let progress = 0;

const loader = document.getElementById("loader");

const loadingNumber = document.getElementById("loadingNumber");

const loadingProgress = document.getElementById("loadingProgress");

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


// ==============================
// CAROUSEL VARIABLES
// ==============================

const slides = document.querySelectorAll(".slide");

const carousel = document.getElementById("carousel");

const prevButton = document.getElementById("prevButton");

const nextButton = document.getElementById("nextButton");

const currentSlide = document.getElementById("currentSlide");

const dotsContainer = document.getElementById("dots");

const infoPanel = document.getElementById("infoPanel");

const panelContent = document.getElementById("panelContent");

const closeButton = document.getElementById("closeButton");

let activeIndex = 0;

const totalSlides = slides.length;


// ==============================
// CREATE NAVIGATION DOTS
// ==============================

for (let i = 0; i < totalSlides; i++) {

    const dot = document.createElement("button");

    dot.classList.add("dot");

    dot.setAttribute(
        "aria-label",
        "Go to slide " + (i + 1)
    );

    dot.addEventListener("click", function () {

        activeIndex = i;

        updateCarousel();

    });

    dotsContainer.appendChild(dot);

}

const dots = document.querySelectorAll(".dot");


// ==============================
// UPDATE CAROUSEL
// ==============================

function updateCarousel() {

    slides.forEach(function (slide, index) {

        slide.classList.remove(
            "active",
            "previous",
            "next",
            "far-left",
            "far-right"
        );

        let position =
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

        slide.tabIndex = position === 0 ? 0 : -1;

        slide.setAttribute(
            "aria-hidden",
            position === 0 ? "false" : "true"
        );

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


// ==============================
// NEXT AND PREVIOUS BUTTONS
// ==============================

function nextSlide() {

    activeIndex =
        (activeIndex + 1) % totalSlides;

    updateCarousel();

}

function previousSlide() {

    activeIndex =
        (activeIndex - 1 + totalSlides) % totalSlides;

    updateCarousel();

}

nextButton.addEventListener("click", nextSlide);

prevButton.addEventListener("click", previousSlide);


// ==============================
// MOUSE SCROLL
// ==============================

let scrollLocked = false;

carousel.addEventListener("wheel", function (event) {

    if (!infoPanel.hidden || event.ctrlKey) {
        return;
    }

    event.preventDefault();

    if (scrollLocked) {
        return;
    }

    let direction =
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


// ==============================
// MOUSE DRAGGING AND MOBILE SWIPE
// ==============================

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

    let distance = event.clientX - startX;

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


// ==============================
// CLICKABLE CAROUSEL CARDS
// ==============================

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


// ==============================
// INFORMATION PANEL CONTENT
// ==============================

const panelData = [

    // CARD 1: ABOUT ME

    `
    <p class="panel-label">01 / INTRODUCTION</p>

    <h1 class="panel-title">
        A little <em>about me.</em>
    </h1>

    <div class="panel-grid">

        <img
            class="panel-image"
            src="images/profile.jpg"
            alt="My Profile Picture"
        >

        <div class="panel-text">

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


    // CARD 2: EDUCATION

    `
    <p class="panel-label">02 / MY JOURNEY</p>

    <h1 class="panel-title">
        Education &amp; <em>Achievements.</em>
    </h1>

    <div class="detail-card">

        <span>COLLEGE / PRESENT</span>

        <h2>Asia Pacific College</h2>

        <p>
            Bachelor of Science in Computer Science,
            specialising in Cybersecurity and Forensics.
        </p>

    </div>

    <div class="detail-card">

        <span>SENIOR HIGH SCHOOL</span>

        <h2>STI Global City</h2>

        <p>
            Information Technology Strand.
        </p>

    </div>

    <div class="detail-card">

        <span>JUNIOR HIGH SCHOOL</span>

        <h2>Benigno "Ninoy" S. Aquino High School</h2>

        <p>
            An important part of my academic journey
            and personal development.
        </p>

    </div>

    <div class="detail-card">

        <span>PERSONAL DEVELOPMENT</span>

        <h2>Leadership &amp; Creativity</h2>

        <p>
            Throughout my academic journey, I have developed
            my leadership, communication and creative skills
            through different school activities and experiences.
        </p>

    </div>
    `,


    // CARD 3: MY SKILLS

    `
    <p class="panel-label">03 / WHAT I DO</p>

    <h1 class="panel-title">
        Technology meets <em>creativity.</em>
    </h1>

    <div class="skills-grid">

        <div class="detail-card">

            <span>01 / WEB DEVELOPMENT</span>

            <h2>HTML</h2>

            <p>
                Creating the structure and content of websites.
            </p>

        </div>

        <div class="detail-card">

            <span>02 / WEB DESIGN</span>

            <h2>CSS</h2>

            <p>
                Designing responsive layouts using
                Flexbox, Grid and styling techniques.
            </p>

        </div>

        <div class="detail-card">

            <span>03 / INTERACTIVITY</span>

            <h2>JavaScript</h2>

            <p>
                Learning to create interactive and dynamic
                website features.
            </p>

        </div>

        <div class="detail-card">

            <span>04 / PROGRAMMING</span>

            <h2>Java</h2>

            <p>
                Learning programming fundamentals and
                object-oriented programming.
            </p>

        </div>

        <div class="detail-card">

            <span>05 / SPECIALISATION</span>

            <h2>Cybersecurity</h2>

            <p>
                Exploring information security and
                digital forensics concepts.
            </p>

        </div>

        <div class="detail-card">

            <span>06 / COLLABORATION</span>

            <h2>GitHub</h2>

            <p>
                Working with repositories, branches,
                commits, issues and pull requests.
            </p>

        </div>

    </div>
    `,


    // CARD 4: MY INTERESTS

    `
    <p class="panel-label">04 / BEYOND THE CLASSROOM</p>

    <h1 class="panel-title">
        The things <em>I enjoy.</em>
    </h1>

    <div class="gallery">

        <div class="gallery-item">

            <img
                src="https://images.unsplash.com/photo-1516280440614-37939bbacd81?w=800&q=85"
                alt="Singing"
            >

            <h3>Singing</h3>

            <p>
                Music is one of my favourite ways
                to express myself.
            </p>

        </div>

        <div class="gallery-item">

            <img
                src="https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=800&q=85"
                alt="Cinema"
            >

            <h3>Crime Series</h3>

            <p>
                I enjoy watching crime series,
                mysteries and investigative stories.
            </p>

        </div>

        <div class="gallery-item">

            <img
                src="https://images.unsplash.com/photo-1493711662062-fa541adb3fc8?w=800&q=85"
                alt="Playing Games"
            >

            <h3>Playing Games</h3>

            <p>
                Gaming is one of the activities
                I enjoy during my free time.
            </p>

        </div>

    </div>
    `,


    // CARD 5: MY DREAMS

    `
    <p class="panel-label">05 / THE FUTURE</p>

    <h1 class="panel-title">
        Everything I <em>aspire to be.</em>
    </h1>

    <div class="panel-grid">

        <img
            class="panel-image"
            src="images/dream.jpg"
            alt="My Dream Motorcycle"
        >

        <div class="panel-text">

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


// ==============================
// OPEN INFORMATION PANEL
// ==============================

let previousFocus = null;

let panelTimer;

function openPanel(index) {

    clearTimeout(panelTimer);

    previousFocus = document.activeElement;

    panelContent.innerHTML = panelData[index];

    infoPanel.hidden = false;

    infoPanel.scrollTop = 0;

    document.body.style.overflow = "hidden";

    requestAnimationFrame(function () {

        requestAnimationFrame(function () {

            if (!infoPanel.hidden) {

                infoPanel.classList.add("open");

                closeButton.focus();

            }

        });

    });

}


// ==============================
// CLOSE INFORMATION PANEL
// ==============================

function closePanel() {

    clearTimeout(panelTimer);

    infoPanel.classList.remove("open");

    panelTimer = setTimeout(function () {

        infoPanel.hidden = true;

        document.body.style.overflow = "";

        if (previousFocus) {

            previousFocus.focus();

        }

    }, 700);

}


// ==============================
// KEYBOARD CONTROLS
// ==============================

document.addEventListener("keydown", function (event) {

    if (!infoPanel.hidden) {

        if (event.key === "Escape") {

            closePanel();

        }

        if (event.key === "Tab") {

            const focusable = infoPanel.querySelectorAll(
                "button, a[href], input, [tabindex='0']"
            );

            const first = focusable[0];

            const last = focusable[focusable.length - 1];

            if (
                event.shiftKey &&
                document.activeElement === first
            ) {

                event.preventDefault();

                last.focus();

            } else if (
                !event.shiftKey &&
                document.activeElement === last
            ) {

                event.preventDefault();

                first.focus();

            }

        }

        return;

    }

    if (event.key === "ArrowRight") {

        nextSlide();

    } else if (event.key === "ArrowLeft") {

        previousSlide();

    }

});


// ==============================
// CUSTOM SPARKLE CURSOR
// ==============================

const sparkleCursor = document.getElementById("sparkleCursor");

const mouseDevice = window.matchMedia(
    "(hover: hover) and (pointer: fine)"
);

const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
);


// Move Sparkle Cursor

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


    // Hover Over Clickable Elements

    if (event.target.closest("button, a, .slide")) {

        sparkleCursor.classList.add("hover");

    } else {

        sparkleCursor.classList.remove("hover");

    }

});


// Click Animation

document.addEventListener("pointerdown", function (event) {

    if (
        mouseDevice.matches &&
        !reducedMotion.matches &&
        event.pointerType === "mouse"
    ) {

        sparkleCursor.classList.add("click");

    }

});


// Release Animation

window.addEventListener("pointerup", function () {

    sparkleCursor.classList.remove("click");

});

window.addEventListener("pointercancel", function () {

    sparkleCursor.classList.remove("click");

});


// Hide Sparkle and Restore Normal Cursor

function hideSparkle() {

    sparkleCursor.classList.remove(
        "visible",
        "hover",
        "click"
    );

    document.body.classList.remove("custom-cursor");

}


// Hide Cursor When Leaving Website

document.documentElement.addEventListener(
    "pointerleave",
    hideSparkle
);

window.addEventListener("blur", hideSparkle);


// Handle Changes in Input Device

mouseDevice.addEventListener("change", hideSparkle);

reducedMotion.addEventListener("change", hideSparkle);


// ==============================
// INITIALISE THE CAROUSEL
// ==============================

updateCarousel();
