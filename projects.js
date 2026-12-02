const projects = [
    "papercut.html",
    "breath.html",
    "penplotter.html",
    "hemihats.html",
    // "noiselaptop.html",
    "stampfont.html",
    // "miniaturebooks.html",
    // "mki.html",
    // "feedbacklasers.html",
    // "plorkmerch.html",
    // "stampwalks.html",
    // "tapenime.html",
    // "textilenime.html",
    "notiondb.html",
    // "wprb.html",
    // "gigglinggardens.html",
    // "barter.html",
    "jp.html",
    "thesis.html"

    // "acrylicmarkers.html",
    // "chainmail.html",
    // "collage.html",
    // "curriculum.html",
    // "doodles.html",
    // "esp32theremin.html",
    // "eventorg.html",
    // "food.html",
    // "icecream.html",
    // "illustrator.html",
    // "journals.html",
    // "leafcurtain.html",
    // "metalshop.html",
    // "miniatures.html",
    // "misc.html",
    // "mittens.html",
    // "musicsite.html",
    // "paperclay.html",
    // "polymerclay.html",
    // "sistervid.html",
    // "stamphandle.html",
    // "tapeloops.html",
    // "touchdesigner.html",
    // "vsco.html",
    // "wirewrapping.html",
];

// Find current project
const currentPage = window.location.pathname.split("/").pop();
const currentIndex = projects.indexOf(currentPage);

// Find previous and next projects (circular navigation)
const previousIndex = (currentIndex - 1 + projects.length) % projects.length;
const nextIndex = (currentIndex + 1) % projects.length;

const previousProject = projects[previousIndex];
const nextProject = projects[nextIndex];

// Create navigation
const navigation = document.createElement("div");
navigation.className = "project-navigation";

// Arrow creation function
function createArrow(project, direction, label) {
    if (!project) return;

    const arrow = document.createElement("a");
    arrow.href = project;
    arrow.className = `arrow ${direction}-arrow`;

    arrow.innerHTML = `
        <img src="/images/Arrow.png" alt="">
        <span class="arrow-text">
            <span>${label}</span>
            <span>project</span>
        </span>
    `;

    return arrow;
}

// Add arrows
const previousArrow = createArrow(previousProject, "left", "previous");
const nextArrow = createArrow(nextProject, "right", "next");

if (previousArrow) navigation.appendChild(previousArrow);
if (nextArrow) navigation.appendChild(nextArrow);

// Insert navigation into page
const header = document.querySelector(".project-header");
if (header) {
    header.appendChild(navigation);
}