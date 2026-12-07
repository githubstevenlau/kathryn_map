const markerIcons = {
    airport: "airport.svg",
    attraction: "attraction.svg",
    bar: "bar.svg",
    cafe: "cafe.svg",
    flower: "flower.svg",
    gallery: "gallery.svg",
    hotel: "hotel.svg",
    museum: "museum.svg",
    music: "music.svg",
    park: "park.svg",
    restaurant: "restaurant.svg",
    rollercoaster: "rollercoaster.svg",
    shopping: "shopping.svg",
 //   default: "default.svg"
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
