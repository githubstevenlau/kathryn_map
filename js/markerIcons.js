const markerIcons = {
    hotel: "hotel.svg",
    restaurant: "restaurant.svg",
    museum: "museum.svg",
    airport: "airport.svg",
    cafe: "cafe.svg",
    attraction: "attraction.svg",
    shopping: "shopping.svg",
    park: "park.svg",
    default: "default.svg"
};

export function getMarkerIcon(category) {

    const key = category?.trim().toLowerCase();

    const filename = Object.hasOwn(markerIcons, key)
        ? markerIcons[key]
        : markerIcons.default;

    return new URL(
        `../icons/${filename}`,
        import.meta.url
    );
}
