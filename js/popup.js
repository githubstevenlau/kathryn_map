import { createCarousel } from "./carousel.js";

export function createPopup(location) {

    const container = document.createElement("article");
    container.className = "map-popup";

    // Optional holiday title
    if (location.groupTitle) {

        const groupTitle = document.createElement("div");

        groupTitle.className = "popup-group";
        groupTitle.textContent = location.groupTitle;

        container.append(groupTitle);
    }

    // Optional location title
    if (location.title) {

        const title = document.createElement("h2");

        title.className = "popup-title";
        title.textContent = location.title;

        container.append(title);
    }

    // Optional image carousel
    if (location.images?.length > 0) {

        const carousel = createCarousel(location.images);

        container.append(carousel);
    }

    // Optional description
    if (location.description) {

        const description = document.createElement("p");

        description.className = "popup-description";
        description.textContent = location.description;

        container.append(description);
    }

    return container;
}