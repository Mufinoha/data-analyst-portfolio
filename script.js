const modal = document.getElementById("image-modal");
const modalImage = document.getElementById("modal-image");
const closeButton = document.getElementById("modal-close");
const projectImages = document.querySelectorAll(".project-image");

let previousFocus = null;

function closeModal() {
    modal.hidden = true;
    modalImage.removeAttribute("src");
    previousFocus?.focus();
}

projectImages.forEach(image => {
    image.setAttribute("tabindex", "0");
    image.setAttribute("role", "button");
    image.setAttribute("aria-label", `Zobrazit obrázek: ${image.alt}`);

    function openModal() {
        previousFocus = document.activeElement;
        modalImage.src = image.src;
        modalImage.alt = image.alt;
        modal.hidden = false;
        closeButton.focus();
    }

    image.addEventListener("click", openModal);
    image.addEventListener("keydown", event => {
        if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            openModal();
        }
    });
});

closeButton.addEventListener("click", closeModal);

modal.addEventListener("click", event => {
    if (event.target === modal) {
        closeModal();
    }
});

document.addEventListener("keydown", event => {
    if (event.key === "Escape" && !modal.hidden) {
        closeModal();
    }
});

// Interaktivní galerie World Population Analysis

const populationMainImage = document.getElementById(
    "population-main-image"
);

const galleryThumbs = document.querySelectorAll(
    ".project-gallery .gallery-thumb"
);

galleryThumbs.forEach(thumb => {
    thumb.addEventListener("click", () => {

        const imagePath = thumb.dataset.image;
        const imageAlt = thumb.dataset.alt;

        populationMainImage.src = imagePath;
        populationMainImage.alt = imageAlt;

        galleryThumbs.forEach(item => {
            item.classList.remove("active");
            item.setAttribute("aria-pressed", "false");
        });

        thumb.classList.add("active");
        thumb.setAttribute("aria-pressed", "true");
    });
});