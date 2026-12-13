const kaart = L.map("kaart").setView([51.21375, 4.44011], 16);

L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
    maxZoom: 19,
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>-bijdragers'
}).addTo(kaart);

// mijn eigen icoon: rond, dus de tip staat in het midden
const logo = L.icon({
    iconUrl: "assets/images/logo-marker.svg",
    iconSize: [48, 48],
    iconAnchor: [24, 24],
    popupAnchor: [0, -26]
});

L.marker([51.21375, 4.44011], { icon: logo, alt: "De Roma in Borgerhout", title: "De Roma in Borgerhout" })
    .addTo(kaart)
    .bindPopup("De Roma, Turnhoutsebaan 286, Borgerhout")
    .openPopup();
