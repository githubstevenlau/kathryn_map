import { TravelMarker } from "./marker.js";
import { config } from "./config.js";
import { loadLocations } from "./locationService.js";

const markers = [];
const routes = new Map();

let map;
let infoWindow;

export async function initMap() {

    const { Map: GoogleMap, InfoWindow } =
        await google.maps.importLibrary("maps");

    await google.maps.importLibrary("marker");

    map = new GoogleMap(document.getElementById("map"), {
        center: {
            lat: 48.8566,
            lng: 2.3522
        },
        zoom: 6,
        mapId: config.googleMaps.mapId,
        streetViewControl: false,
        mapTypeControl: false
    });

    infoWindow = new InfoWindow({
        maxWidth: 320
    });

    const locations = await loadLocations();

    locations.forEach(location => {
        const marker = new TravelMarker(
            map,
            location,
            infoWindow
        );

        markers.push(marker);
    });

    const groups = groupLocations(locations);

    //drawRoutes(groups);
    createHolidayFilter(groups);
    //createRouteToggle();
    //updateRouteVisibility();
    fitVisibleMarkers(markers);
}

function groupLocations(locations) {

    const groups = new Map();

    locations.forEach(location => {

        if (!location.groupId) {
            return;
        }

        if (!groups.has(location.groupId)) {
            groups.set(location.groupId, []);
        }

        groups.get(location.groupId).push(location);
    });

    groups.forEach(group => {
        group.sort((a, b) =>
            (a.order ?? Infinity) - (b.order ?? Infinity)
        );
    });

    return groups;
}

function drawRoutes(groups) {

    groups.forEach((locations, groupId) => {

        if (locations.length < 2) {
            return;
        }

        const path = locations.map(location =>
            location.position
        );

        const route = new google.maps.Polyline({
            path,
            geodesic: true,
            strokeColor: locations[0].colour ?? "#2563eb",
            strokeOpacity: 0.8,
            strokeWeight: 3,
            map
        });

        routes.set(groupId, route);
    });
}

function createHolidayFilter(groups) {

    const filter = document.getElementById("holiday-filter");

    groups.forEach((locations, groupId) => {

        const option = document.createElement("option");

        option.value = groupId;
        option.textContent =
            locations[0].groupTitle ?? groupId;

        filter.append(option);
    });

    filter.addEventListener("change", event => {
        filterMarkers(event.target.value);
    });
}

function filterMarkers(groupId) {

    infoWindow.close();

    const visibleMarkers = [];

    markers.forEach(marker => {

        const visible =
            groupId === "all" ||
            marker.getGroupId() === groupId;

        marker.setVisible(visible);

        if (visible) {
            visibleMarkers.push(marker);
        }
    });

    routes.forEach((route, routeGroupId) => {

        const visible =
            groupId === "all" ||
            routeGroupId === groupId;

        route.setMap(visible ? map : null);
    });

    fitVisibleMarkers(visibleMarkers);
}

function fitVisibleMarkers(visibleMarkers) {

    if (visibleMarkers.length === 0) {
        return;
    }

    if (visibleMarkers.length === 1) {
        map.setCenter(visibleMarkers[0].getPosition());
        map.setZoom(14);
        return;
    }

    const bounds = new google.maps.LatLngBounds();

    visibleMarkers.forEach(marker => {
        bounds.extend(marker.getPosition());
    });

    map.fitBounds(bounds, 60);
}
