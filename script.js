// Konya Merkez Koordinatları ve OpenLayers Harita Kurulumu
const map = new ol.Map({
    target: 'map', // HTML içindeki div ID'si
    layers: [
        // Altlık Olarak OpenStreetMap (OSM) Katmanı
        new ol.layer.Tile({
            source: new ol.source.OSM()
        })

    ],
    view: new ol.View({
        // EPSG:4326 koordinatını OpenLayers'ın kullandığı Web Mercator (EPSG:3857) sistemine çevirir
        center: ol.proj.fromLonLat([32.4846, 37.8746]), 
        zoom: 12
    })
});