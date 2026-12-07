import { createPopup } from "./popup.js";
import { getMarkerIcon} from "./markerIcons.js";

export class TravelMarker {

    constructor(map, location, infoWindow) {
        this.map = map;
        this.location = location;
        this.infoWindow = infoWindow;

        this.marker = this.createMarker();
        this.registerEvents();
    }

    createMarker() {

        const {
            AdvancedMarkerElement,
            PinElement
        } = google.maps.marker;

        const icon = getMarkerIcon(
            this.location.category
        );

        const pinOptions = {
            background: this.location.color ?? "#dc2626",
            borderColor: "#ffffff",
            glyphColor: "#ffffff",
            scale: 1.3
        };

        if (icon) {
            pinOptions.glyphSrc = icon;
        } else {
            pinOptions.glyphText = "";
        }

        const pin = new PinElement(pinOptions);
        /*
        const pin = new PinElement({
            background: this.location.colour ?? "#dc2626",
            borderColor: "#ffffff",
            glyphSrc: icon,
            scale: 1.3
        });
         */

        const marker = new AdvancedMarkerElement({
            map: this.map,
            position: this.location.position,
            title: this.location.title ?? "Visited location",
            gmpClickable: true
        });

        marker.append(pin);

        return marker;
    }

    registerEvents() {
        this.marker.addEventListener("gmp-click", () => {
            this.showPopup();
        });
    }

    showPopup() {
        this.infoWindow.close();

        this.infoWindow.setContent(
            createPopup(this.location)
        );

        this.infoWindow.open({
            map: this.map,
            anchor: this.marker
        });
    }

    setVisible(visible) {
        this.marker.map = visible ? this.map : null;
    }

    getGroupId() {
        return this.location.groupId;
    }

    getPosition() {
        return this.location.position;
    }
}