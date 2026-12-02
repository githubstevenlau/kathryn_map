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

    // Optional image
    if (location.image) {
        const image = document.createElement("img");

        image.className = "popup-image";
        image.src = location.image;
        image.alt = location.title ?? "Location photograph";
        image.loading = "lazy";

        image.addEventListener("error", () => {
            image.remove();
        });

        container.append(image);
    }

    // Description
    const description = document.createElement("p");

    description.className = "popup-description";
    description.textContent = location.description;

    container.append(description);

    return container;
}