export function createCarousel(images = []) {

    if (images.length === 0) {
        return null;
    }

    let currentIndex = 0;

    const container = document.createElement("div");
    container.className = "image-carousel";

    const viewport = document.createElement("div");
    viewport.className = "carousel-viewport";

    // Image
    const image = document.createElement("img");
    image.className = "carousel-image";
    viewport.append(image);

    // Image caption
    const caption = document.createElement("div");
    caption.className = "carousel-caption";

    // Image counter
    const counter = document.createElement("span");
    counter.className = "carousel-counter";
    counter.setAttribute("aria-live", "polite");

    // Previous button
    const previous = document.createElement("button");
    previous.type = "button";
    previous.className = "carousel-button previous";
    previous.textContent = "❮";
    previous.setAttribute("aria-label", "Previous image");

    // Next button
    const next = document.createElement("button");
    next.type = "button";
    next.className = "carousel-button next";
    next.textContent = "❯";
    next.setAttribute("aria-label", "Next image");

    // Navigation dots
    const dotsContainer = document.createElement("div");
    dotsContainer.className = "carousel-dots";

    const dots = images.map((_, index) => {

        const dot = document.createElement("button");

        dot.type = "button";
        dot.className = "carousel-dot";

        dot.setAttribute(
            "aria-label",
            `Show image ${index + 1}`
        );

        dot.addEventListener("click", () => {
            currentIndex = index;
            renderImage();
        });

        dotsContainer.append(dot);

        return dot;
    });

    function renderImage() {

        const current = images[currentIndex];

        image.src = current.src;
        image.alt = current.alt ?? "Location photograph";

        caption.textContent = current.caption ?? "";
        caption.hidden = !current.caption;

        counter.textContent =
            `${currentIndex + 1} / ${images.length}`;

        dots.forEach((dot, index) => {

            const active = index === currentIndex;

            dot.classList.toggle("active", active);

            dot.setAttribute(
                "aria-pressed",
                String(active)
            );
        });
    }

    previous.addEventListener("click", () => {

        currentIndex =
            (currentIndex - 1 + images.length)
            % images.length;

        renderImage();
    });

    next.addEventListener("click", () => {

        currentIndex =
            (currentIndex + 1) % images.length;

        renderImage();
    });

    // Only show navigation if there are multiple images
    if (images.length > 1) {
        viewport.append(previous, next, counter);
    }

    container.append(viewport, caption);

    if (images.length > 1) {
        container.append(dotsContainer);
    }

    renderImage();

    return container;
}
