"use strict";

async function initMap() {

    const { Map } = await google.maps.importLibrary("maps");
    const { AdvancedMarkerElement } = await google.maps.importLibrary("marker");

    const map = new Map(document.getElementById('map'), {
        center: { lat: 51.41440159227802, lng: -0.007830720535929274 },
        zoom: 5,
        mapId: 'KATHRYN_MAP',
    });

    const homeContentString =
        '<div id="content">' +
        '<div id="siteNotice"></div>' +
        '<h1 id="firstHeading" class="firstHeading">Home</h1>';

    const homeInfoWindow = new google.maps.InfoWindow({
        content: homeContentString,
        ariaLabel: "Home",
    });

    const homeMarker = new AdvancedMarkerElement({
        map,
        position: { lat: 51.41440159227802, lng: -0.007830720535929274 },
        title: "Home",
    });

    homeMarker.addListener("click", () => {
        homeInfoWindow.open({
            anchor: homeMarker,
            map,
        });
    });

    // First date 10 Dec 2022
    const boccaSocial = { lat: 51.408444990057625, lng: -0.025301557502771018 };

    const boccaSocialContentString =
        '<div id="content">' +
            '<div id="siteNotice"></div>' +
                '<div id="infoBox-img">' +
                    '<img src="assets/images/bocca0.jpg" width="300" alt="Bocca Social entrance" />' +
                    '<img src="assets/images/bocca1.jpg" width="300" alt="Bocca Social menu" />' +
                '</div>' +
            '<h1 id="firstHeading" class="firstHeading">Bocca Social</h1>' +
            '<div id="bodyContent">' +
                'First date with Kathryn on 10 Dec 2022. Italian restaurant on Beckenham High Street.' +
            '</div>' +
        '</div>';

    const boccaSocialInfoWindow = new google.maps.InfoWindow({
        content: boccaSocialContentString,
        ariaLabel: "Bocca Social",
    });

    const boccaSocialMarker = new google.maps.Marker({
        position: boccaSocial,
        map,
        title: "Bocca Social",
    });

    boccaSocialMarker.addListener("click", () => {
        boccaSocialInfoWindow.open({
            anchor: boccaSocialMarker,
            map,
        });
    });


    // Amsterdam April 2023
    const hotelJakarta = { lat: 52.37950628254069, lng: 4.922408613241471 };

    const hotelJakartaContentString =
        '<div id="content">' +
            '<div id="siteNotice">Kathryn and Steven Amsterdam 25-27 April 2023</div>' +
            '<div id="infoBox-img">' +
            '<img src="assets/images/hotel_jakarta.jpg" width="400" alt="Hotel Jakarta" />' +
            '</div>' +
            '<h1 id="firstHeading" class="firstHeading">Hotel Jakarta</h1>' +
            '<div id="bodyContent">' +
                'The beautiful hotel for our stay 25-26 April 2023. Our first holiday together.' +
            '</div>' +
        '</div>';

    const hotelJakartaInfoWindow = new google.maps.InfoWindow({
        content: hotelJakartaContentString,
        ariaLabel: "Hotel Jakarta",
    });

    const hotelJakartaMarker = new google.maps.Marker({
        position: hotelJakarta,
        map,
        title: "Hotel Jakarta",
    });

    hotelJakartaMarker.addListener("click", () => {
        hotelJakartaInfoWindow.open({
            anchor: hotelJakartaMarker,
            map,
        });
    });

    const seafoodAmsterdam = { lat: 52.36047384612517, lng: 4.878747481970813 };

    const seafoodAmsterdamContentString =
        '<div id="content">' +
            '<div id="siteNotice">Kathryn and Steven Amsterdam 25-27 April 2023</div>' +
            '<h1 id="firstHeading" class="firstHeading">Seafood Bar</h1>' +
            '<div id="bodyContent">' +
                "Dinner first day 25 April 2023 before our visit to the Rijksmuseum" +
            '</div>' +
        '</div>';

    const seafoodAmsterdamInfoWindow = new google.maps.InfoWindow({
        content: seafoodAmsterdamContentString,
        ariaLabel: "Keukenhof",
    });

    const seafoodAmsterdamMarker = new AdvancedMarkerElement({
        map,
        position: seafoodAmsterdam,
        title: "Seafood Bar",
    });

    seafoodAmsterdamMarker.addListener("click", () => {
        seafoodAmsterdamInfoWindow.open({
            anchor: seafoodAmsterdamMarker,
            map,
        });
    });

    const rijksmuseum = { lat: 52.36, lng: 4.8852 };

    const rijksmuseumContentString =
        '<div id="content">' +
        '<div id="siteNotice">Kathryn and Steven Amsterdam 25-27 April 2023</div>' +
        '<div id="infoBox-img">' +
        '<img src="assets/images/rijks_vermeer.jpg" width="400" alt="Vermeer exhibition at the Rijksmuseum" />' +
        '</div>' +
        '<h1 id="firstHeading" class="firstHeading">Rijksmuseum</h1>' +
        '<div id="bodyContent">' +
        "The Vermeer exhibition at the Rijksmuseum 25 April 2023" +
        '</div>' +
        '</div>';

    const rijksmuseumInfoWindow = new google.maps.InfoWindow({
        content: rijksmuseumContentString,
        ariaLabel: "Rijksmuseum",
    });

    const rijksmuseumMarker = new AdvancedMarkerElement({
        map,
        position: rijksmuseum,
        title: "Rijksmuseum",
    });

    rijksmuseumMarker.addListener("click", () => {
        rijksmuseumInfoWindow.open({
            anchor: rijksmuseumMarker,
            map,
        });
    });

    const keukenhof = { lat: 52.26975309745833, lng: 4.547123268622359 };

    const keukenhofMarker = new AdvancedMarkerElement({
        map,
        position: keukenhof,
        title: "Keukenhof",
    });

    const keukenhofContentString =
        '<div id="content">' +
        '<div id="siteNotice">Kathryn and Steven Amsterdam 25-27 April 2023</div>' +
        '<div id="infoBox-img">' +
        '<img src="assets/images/keukenhof_ks_web.jpg" width="400" alt="Keukenhof Kathryn and Steven" />' +
        '</div>' +
        '<h1 id="firstHeading" class="firstHeading">Keukenhof</h1>' +
        '<div id="bodyContent">' +
        "Perfect timing for when we visited 26 April 2023, the beautiful tulips were in full bloom." +
        '</div>' +
        '</div>';

    const keukenhofInfoWindow = new google.maps.InfoWindow({
        content: keukenhofContentString,
        maxWidth: 400,
        ariaLabel: "Keukenhof",
    });

    keukenhofMarker.addListener("click", () => {
        keukenhofInfoWindow.open({
            anchor: keukenhofMarker,
            map,
        });
    });

    const anneFrankHouse = { lat: 52.3752, lng: 4.884 };

    const anneFrankHouseMarker = new AdvancedMarkerElement({
        map,
        position: anneFrankHouse,
        title: "Anne Frank House",
    });

    const anneFrankHouseContentString =
        '<div id="content">' +
        '<div id="siteNotice">Kathryn and Steven Amsterdam 25-27 April 2023</div>' +
        '<h1 id="firstHeading" class="firstHeading">Anne Frank House</h1>' +
        '<div id="bodyContent">Visit to the Anne Frank House museum on 26 April 2023</div>' +
        '</div>';

    const anneFrankHouseInfoWindow = new google.maps.InfoWindow({
        content: anneFrankHouseContentString,
        ariaLabel: "Anne Frank House",
    });

    anneFrankHouseMarker.addListener("click", () => {
        anneFrankHouseInfoWindow.open({
            anchor: anneFrankHouseMarker,
            map,
        });
    });

    // concert Roundhouse Ellie Goulding Oct 2023
    const roundhouse = { lat: 51.54338461388903, lng: -0.1518797288351854 };

    const roundhouseContentString =
        '<div id="content">' +
            '<h1 id="firstHeading" class="firstHeading">Roundhouse</h1>' +
            '<div id="bodyContent">' +
            '<ul>' +
                '<li>24 Oct 2023 Ellie Goulding</li>' +
            '</ul>' +
            '</div>' +
        '</div>';

    const roundhouseInfoWindow = new google.maps.InfoWindow({
        content: roundhouseContentString,
        ariaLabel: "Roundhouse",
    });

    const roundhouseMarker = new AdvancedMarkerElement({
        map,
        position: roundhouse,
        title: "Roundhouse",
    });

    roundhouseMarker.addListener("click", () => {
        roundhouseInfoWindow.open({
            anchor: roundhouseMarker,
            map,
        });
    });

    // Barcelona April 2024
    const sallesPere = { lat: 41.39695216566915, lng: 2.1924138317727158 };

    const sallesPereContentString =
        '<div id="content">' +
            '<div id="siteNotice">Kathryn, Steven, Ellis and Heath Barcelona 7-11 Apr 2024</div>' +
            '<h1 id="firstHeading" class="firstHeading">Salles Pere IV Hotel</h1>' +
            '<div id="bodyContent">' +
                "The lovely hotel where we stayed 7-10 April 2024, " +
                "great location with a spa, pool and rooftop bar." +
            '</div>' +
        '</div>';

    const sallesPereInfoWindow = new google.maps.InfoWindow({
        content: sallesPereContentString,
        ariaLabel: "Salles Pere IV Hotel",
    });

    const sallesPereMarker = new AdvancedMarkerElement({
        map,
        position: sallesPere,
        title: "Salles Pere IV Hotel",
    });

    sallesPereMarker.addListener("click", () => {
        sallesPereInfoWindow.open({
            anchor: sallesPereMarker,
            map,
        });
    });

    const icebarcelona = { lat: 41.38556354344581, lng: 2.197352671163502 };

    const icebarcelonaContentString =
        '<div id="content">' +
            '<div id="siteNotice">Kathryn, Steven, Ellis and Heath Barcelona 7-11 Apr 2024</div>' +
            '<div id="infoBox-img">' +
                '<img src="assets/images/icebar.jpg" width="400" alt="Icebarcelona Kathryn, Ellis, Heath and Steven" />' +
            '</div>' +
            '<h1 id="firstHeading" class="firstHeading">Icebarcelona</h1>' +
            '<div id="bodyContent">' +
                'Holiday with Kathryn, Ellis, Heath and Steven.' +
                'Our first activity in Barcelona on 7 April 2024' +
            '</div>' +
        '</div>';

    const icebarcelonaInfoWindow = new google.maps.InfoWindow({
        content: icebarcelonaContentString,
        maxWidth: 400,
        ariaLabel: "Icebarcelona",
    });

    const icebarcelonaMarker = new AdvancedMarkerElement({
        map,
        position: icebarcelona,
        title: "Icebarcelona",
    });

    icebarcelonaMarker.addListener("click", () => {
        icebarcelonaInfoWindow.open({
            anchor: icebarcelonaMarker,
            map,
        });
    });

    const saxCafe = { lat: 41.39118195614276, lng: 2.196915936920944 };

    const saxCafeContentString =
        '<div id="content">' +
            '<div id="siteNotice">Kathryn, Steven, Ellis and Heath Barcelona 7-11 Apr 2024</div>' +
            '<h1 id="firstHeading" class="firstHeading">Sax Cafe</h1>' +
            '<div id="bodyContent">' +
                'Pizza and pasta for dinner on our first night in Barcelona on 7 April 2024' +
            '</div>' +
        '</div>';

    const saxCafeInfoWindow = new google.maps.InfoWindow({
        content: saxCafeContentString,
        ariaLabel: "Sax Cafe",
    });

    const saxCafeMarker = new AdvancedMarkerElement({
        map,
        position: saxCafe,
        title: "Sax Cafe",
    });

    saxCafeMarker.addListener("click", () => {
        saxCafeInfoWindow.open({
            anchor: saxCafeMarker,
            map,
        });
    });

    const parkGuell = { lat: 41.41463959955516, lng: 2.1526944970858692 };

    const parkGuellContentString =
        '<div id="content">' +
            '<div id="siteNotice">Kathryn, Steven, Ellis and Heath Barcelona 7-11 Apr 2024</div>' +
            '<h1 id="firstHeading" class="firstHeading">Park Guell</h1>' +
            '<div id="bodyContent">Park Guell guided tour 8 April 2024</div>' +
        '</div>';

    const parkGuellInfoWindow = new google.maps.InfoWindow({
        content: parkGuellContentString,
        ariaLabel: "Park Guell",
    });

    const parkGuellMarker = new AdvancedMarkerElement({
        map,
        position: parkGuell,
        title: "Park Guell",
    });

    parkGuellMarker.addListener("click", () => {
        parkGuellInfoWindow.open({
            anchor: parkGuellMarker,
            map,
        });
    });

    const pobleEspanyol = { lat: 41.369088256902614, lng: 2.1469514978508744 };

    const pobleEspanyolContentString =
        '<div id="content">' +
            '<div id="siteNotice">Kathryn, Steven, Ellis and Heath Barcelona 7-11 Apr 2024</div>' +
            '<h1 id="firstHeading" class="firstHeading">Poble Espanyol</h1>' +
            '<div id="bodyContent">' +
            'Examples of different Spanish architecture, 8 April 2024' +
            '</div>' +
        '</div>';

    const pobleEspanyolInfoWindow = new google.maps.InfoWindow({
        content: pobleEspanyolContentString,
        ariaLabel: "Poble Espanyol",
    });

    const pobleEspanyolMarker = new AdvancedMarkerElement({
        map,
        position: pobleEspanyol,
        title: "Poble Espanyol",
    });

    pobleEspanyolMarker.addListener("click", () => {
        pobleEspanyolInfoWindow.open({
            anchor: pobleEspanyolMarker,
            map,
        });
    });

    const tablaoCarmen = { lat: 41.36893778939506, lng: 2.148909823270879 };

    const tablaoCarmenContentString =
        '<div id="content">' +
            '<div id="siteNotice">Kathryn, Steven, Ellis and Heath Barcelona 7-11 Apr 2024</div>' +
            '<h1 id="firstHeading" class="firstHeading">Tablao de Carmen</h1>' +
            '<div id="bodyContent">' +
            'Flamenco show with dinner, 8 April 2024' +
            '</div>' +
        '</div>';

    const tablaoCarmenInfoWindow = new google.maps.InfoWindow({
        content: tablaoCarmenContentString,
        ariaLabel: "Tablao de Carmen",
    });

    const tablaoCarmenMarker = new AdvancedMarkerElement({
        map,
        position: tablaoCarmen,
        title: "Tablao de Carmen",
    });

    tablaoCarmenMarker.addListener("click", () => {
        tablaoCarmenInfoWindow.open({
            anchor: tablaoCarmenMarker,
            map,
        });
    });

    const sagradaFamilia = { lat: 41.4036, lng: 2.1744};

    const sagradaFamiliaMarker = new AdvancedMarkerElement({
        map,
        position: sagradaFamilia,
        title: "Sagrada Familia",
    });

    const sagradaFamiliaContentString =
        '<div id="content">' +
        '<div id="siteNotice">Kathryn, Steven, Ellis and Heath Barcelona 7-11 Apr 2024</div>' +
        '</div>' +
        '<h1 id="firstHeading" class="firstHeading">Sagrada Familia</h1>' +
        '<div id="bodyContent">' +
        'Steven and Heath visit and guided tour of the Basilica de la Sagrada Familia ' +
        'on 9 Apr 2026 since Ellis was not feeling well in the morning.' +
        '</div>' +
        '</div>';

    const sagradaFamiliaInfoWindow = new google.maps.InfoWindow({
        content: sagradaFamiliaContentString,
        ariaLabel: "Sagrada Familia",
    });

    sagradaFamiliaMarker.addListener("click", () => {
        sagradaFamiliaInfoWindow.open({
            anchor: sagradaFamiliaMarker,
            map,
        });
    });

    // Cedar Hollow Oxford - Treehouse May 2025
    const cedarHollow = { lat: 51.753197827181495, lng: -1.1870044999995186 };

    const cedarHollowMarker = new AdvancedMarkerElement({
        map,
        position: cedarHollow,
        title: "Cedar Hollow Oxford, The Oaks",
    });

    const cedarHollowContentString =
        '<div id="content">' +
        '<div id="siteNotice">Cedar Hollow treehouse with Steven, Kathryn, Georgia, Lydia, Ellis and Heath 27-29 May 2024' +
        '</div>' +
        '<h1 id="firstHeading" class="firstHeading">Cedar Hollow</h1>' +
        '<div id="bodyContent">' +
        'The magical treehouse where we stayed 27-29 May 2024' +
        '</div>' +
        '</div>';

    const cedarHollowInfoWindow = new google.maps.InfoWindow({
        content: cedarHollowContentString,
        ariaLabel: "Cedar Hollow",
    });

    cedarHollowMarker.addListener("click", () => {
        cedarHollowInfoWindow.open({
            anchor: cedarHollowMarker,
            map,
        });
    });

    // Jersey July 2025
    const mertonHotel = { lat: 49.17997176167176, lng: -2.0938228299400423 };

    const mertonHotelContentString =
        '<div id="content">' +
        '<div id="siteNotice">Kathryn, Ellis, Heath and Steven Jersey 25-31 July 2025</div>' +
        '<h1 id="firstHeading" class="firstHeading">Merton Hotel</h1>' +
        '<div id="bodyContent">' +
        'The lovely hotel where we stayed for our holiday in Jersey' +
        '</div>' +
        '</div>';

    const mertonHotelInfoWindow = new google.maps.InfoWindow({
        content: mertonHotelContentString,
        ariaLabel: "Merton Hotel",
    });

    const mertonHotelMarker = new AdvancedMarkerElement({
        map,
        position: mertonHotel,
        title: "Merton Hotel",
    });

    mertonHotelMarker.addListener("click", () => {
        mertonHotelInfoWindow.open({
            anchor: mertonHotelMarker,
            map,
        });
    });

    // Bath September 2025
    const guildhallBath = { lat: 51.38229963513063, lng: -2.358914190887898 };

    // San Sebastian October 2025
    const villaFavorita = { lat: 43.31700809564674, lng: -1.9858997367605542 };

    const villaFavoritaContentString =
        '<div id="content">' +
            '<div id="siteNotice">Kathryn and Steven in San Sebastian 19-23 October 2025</div>' +
            '<h1 id="firstHeading" class="firstHeading">Hotel Villa Favorita</h1>' +
            '<div id="bodyContent">' +
                'The gorgeous hotel where we stayed 19-20 October 2025 ' +
                'that Kathryn organised for Steven\'s 50th birthday. The view of ' +
                'the beach and sea from the window was stunning. Breakfast and drinks ' +
                'in the beautiful bar.' +
            '</div>' +
        '</div>';

    const villaFavoritaInfoWindow = new google.maps.InfoWindow({
        content: villaFavoritaContentString,
        ariaLabel: "Hotel Villa Favorita",
    });

    const villaFavoritaMarker = new AdvancedMarkerElement({
        map,
        position: villaFavorita,
        title: "Hotel Villa Favorita",
    });

    villaFavoritaMarker.addListener("click", () => {
        villaFavoritaInfoWindow.open({
            anchor: villaFavoritaMarker,
            map,
        });
    });

    const arima = { lat:43.29095667152992, lng: -1.9809372899031183 };

    const arimaContentString =
        '<div id="content">' +
            '<div id="siteNotice">Kathryn and Steven in San Sebastian 19-23 October 2025</div>' +
            '<h1 id="firstHeading" class="firstHeading">ARIMA Hotel & Spa</h1>' +
            '<div id="bodyContent">' +
                'The beautiful hotel where we stayed 21-22 October 2025 ' +
                'that Kathryn organised for Steven\'s 50th birthday. We had a lovely balcony and a great ' +
                'view of the grounds and forest. We used the luxury spa and had a relaxing massage.' +
            '</div>' +
        '</div>';

    const arimaInfoWindow = new google.maps.InfoWindow({
        content: arimaContentString,
        ariaLabel: "ARIMA Hotel and Spa",
    });

    const arimaMarker = new AdvancedMarkerElement({
        map,
        position: arima,
        title: "ARIMA Hotel & Spa",
    });

    arimaMarker.addListener("click", () => {
        arimaInfoWindow.open({
            anchor: arimaMarker,
            map,
        });
    });

    const martinb = { lat: 43.26694601928382, lng: -2.0156468200988975 };
    const martinbContentString =
        '<div id="content">' +
            '<div id="siteNotice">Kathryn and Steven in San Sebastian 19-23 October 2025</div>' +
            '<h1 id="firstHeading" class="firstHeading">Restaurante Martin Berasategui</h1>' +
            '<div id="bodyContent">' +
                'Also referred to as Martin B, Three-Star Michelin restaurant in ' +
                'San Sebastián visited on 22 October 2025 for lunch to celebrate ' +
                'Steven\'s 50th birthday organised by Kathryn. We had the amazing tasting menu.' +
            '</div>' +
        '</div>';

    const martinbInfoWindow = new google.maps.InfoWindow({
        content: martinbContentString,
        ariaLabel: "Martin Berasategui",
    });

    const martinbMarker = new AdvancedMarkerElement({
        map,
        position: martinb,
        title: "Martin Berasategui",
    });

    martinbMarker.addListener("click", () => {
        martinbInfoWindow.open({
            anchor: martinbMarker,
            map,
        });
    });

    // Disneyland Paris August 2026
    const bandbHotel = { lat: 48.839336104684655, lng: 2.7818560921374247 };

    const bandbHotelContentString =
        '<div id="content">' +
        '<div id="siteNotice">Disneyland Paris August 2026</div>' +
        '<h1 id="firstHeading" class="firstHeading">B&B HOTEL</h1>' +
        '<div id="bodyContent">' +
        'B&B HOTEL Marne-la-Vallée Val d\'Europe.' +
        'The hotel where we stayed 28 August - 1 Sep 2026 ' +
        'for our trip to Disneyland Paris: Kathryn, Ellis, Heath, ' +
        'Harrison, Georgia, Lydia and Steven.' +
        '</div>' +
        '</div>';

    const bandbHotelInfoWindow = new google.maps.InfoWindow({
        content: bandbHotelContentString,
        ariaLabel: "B&B HOTEL",
    });

    const bandbHotelMarker = new AdvancedMarkerElement({
        map,
        position: bandbHotel,
        title: "B&B HOTEL Marne-la-Vallée Val d\'Europe",
    });

    bandbHotelMarker.addListener("click", () => {
        bandbHotelInfoWindow.open({
            anchor: bandbHotelMarker,
            map,
        });
    });

    const disneylandParis = { lat: 48.86861952901708, lng: 2.783725830317585 };
    const disneylandParisContentString =
        '<div id="content">' +
        '<div id="siteNotice">Disneyland Paris August 2026</div>' +
        '<h1 id="firstHeading" class="firstHeading">Disneyland Paris</h1>' +
        '<div id="bodyContent">' +
        'Disneyland Paris 29-31 Aug 2026 ' +
        'with Kathryn, Ellis, Heath, Harrison, Georgia, Lydia, Steven, Natalie, Atul and Annoushka.' +
        '</div>' +
        '</div>';

    const disneylandParisInfoWindow = new google.maps.InfoWindow({
        content: disneylandParisContentString,
        ariaLabel: "Disneyland Paris",
    });

    const disneylandParisMarker = new AdvancedMarkerElement({
        map,
        position: disneylandParis,
        title: "Disneyland Paris",
    });

    disneylandParisMarker.addListener("click", () => {
        disneylandParisInfoWindow.open({
            anchor: disneylandParisMarker,
            map,
        });
    });

    // Healesville Sanctuary 20 Oct 2026
    const healesvilleSanctuary = { lat: -37.683605439123816, lng: 145.53160543012774 };

    const healesvilleSanctuaryContentString =
        '<div id="content">' +
        '<div id="siteNotice">Kat and Steven Australia October 2026</div>' +
        '<h1 id="firstHeading" class="firstHeading">Healesville Sanctuary</h1>' +
        '<div id="bodyContent">' +
        'Healesville Sanctuary' +
        '</div>' +
        '</div>';
}

window.initMap = initMap();
