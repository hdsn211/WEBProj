const track = document.querySelector(".poster-track");
const prevBtn = document.querySelector(".arrow.left");
const nextBtn = document.querySelector(".arrow.right");

track.innerHTML += track.innerHTML;

let position = 0;
let speed = 0.5;
let posterWidth = track.children[0].offsetWidth + 20;
let totalWidth = posterWidth * (track.children.length / 2);


function autoScroll() {
    position += speed;

    if (position >= totalWidth) {
        position = 0;
    }

    track.style.transform = `translateX(-${position}px)`;
    requestAnimationFrame(autoScroll);
}

nextBtn.addEventListener("click", () => {
    position += posterWidth;
});

prevBtn.addEventListener("click", () => {
    position -= posterWidth;
    if (position < 0) position = totalWidth;
});

track.addEventListener("mouseenter", () => speed = 0);
track.addEventListener("mouseleave", () => speed = 0.5);

requestAnimationFrame(autoScroll);

document.getElementById("searchForm").addEventListener("submit", function(e) {
    e.preventDefault();

    const query = document.getElementById("searchInput").value.trim().toLowerCase();
    if (!query) return;

    const posters = {
        "avengers": "27.webp",
        "inception": "3.jpg",
        "300": "4.webp",
    };

    let found = null;
    for (let title in posters) {
        if (title.includes(query)) {
            found = posters[title];
            break;
        }
    }

    if (found) {
        window.open(found, "_blank");
    } else {
        alert("Movie not found!");
    }

    document.getElementById("searchInput").value = "";
});

const posterLinks = {
    "300": "4.webp",
};

document.querySelectorAll(".poster-track img").forEach(img => {
    img.addEventListener("click", () => {
        const title = img.dataset.title.toLowerCase();
        if (posterLinks[title]) {
            window.open(posterLinks[title], "_blank"); // open poster in new tab
        } else {
            alert("Poster not found!");
        }
    });
});

let startX = 0;

track.addEventListener("touchstart", e => {
    startX = e.touches[0].clientX;
});

track.addEventListener("touchmove", e => {
    const currentX = e.touches[0].clientX;
    const diff = startX - currentX;
    position += diff * 0.8;
    startX = currentX;
});

document.addEventListener("visibilitychange", () => {
    speed = document.hidden ? 0 : 0.5;
});

document.querySelectorAll(".mobile-nav a").forEach(link => {
    link.addEventListener("click", () => {
        document.querySelector(".mobile-nav a.active")?.classList.remove("active");
        link.classList.add("active");
    });
});

document.querySelectorAll(".row img").forEach(img => {
    img.addEventListener("click", () => {
        window.open(img.src, "_blank");
    });
});