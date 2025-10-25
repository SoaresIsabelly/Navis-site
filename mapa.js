// mapa.js (LÓGICA DO MAPA GEOAPIFY E LEAFLET)

document.addEventListener('DOMContentLoaded', () => {

    
    const API_KEY = "0e7ce035e3bd43918369a5d52085c3bf"; 
    
    // Versão limpa da URL:
    const MAP_TILE_URL = `https://maps.geoapify.com/v1/tile/carto/{z}/{x}/{y}.png?&apiKey=0e7ce035e3bd43918369a5d52085c3bf`; 
    
    const ATTRIBUTION = 'Powered by <a href="https://www.geoapify.com/" target="_blank">Geoapify</a> | © OpenStreetMap contributors';


    
    

    // 'mapa' é o ID do DIV no mapa.html
    const map = L.map('mapa').setView([-23.55052, -46.63330], 12); 


    
    L.tileLayer(MAP_TILE_URL, {
        maxZoom: 20,
        attribution: ATTRIBUTION 
    }).addTo(map);


    
    L.marker([-23.55052, -46.63330])
        .addTo(map)
        .bindPopup('Olá! Você está aqui.')
        .openPopup();

    console.log("Mapa Geoapify carregado com sucesso!");
    
    // ... Adicionar lógica de busca de endereço aqui se necessário

});