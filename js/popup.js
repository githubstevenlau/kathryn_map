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
        container.append(createCarousel(location.images));
    }

    // Optional description
    if (location.description) {
        const description = document.createElement("p");

        description.className = "popup-description";
        description.textContent = location.description;

        container.append(description);
    }

    // Optional bullet points
    if (location.bulletPoints?.length > 0) {

        // Optional bullet point heading
        if (location.bulletTitle) {
            const heading = document.createElement("h3");

            heading.className = "popup-bullet-title";
            heading.textContent = location.bulletTitle;

            container.append(heading);
        }

        const list = document.createElement("ul");
        list.className = "popup-bullet-list";

        location.bulletPoints.forEach(point => {

            const item = document.createElement("li");

            item.textContent = point;

            list.append(item);
        });

        container.append(list);
    }

    return container;
}
