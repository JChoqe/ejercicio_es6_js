/*
Dado el siguiente javascript, utiliza .filter() para mostrar por consola los streamers que incluyan la palabra introducida en el input. 
De esta forma, si introduzco 'Ru' me deberia de mostrar solo el streamer 'Rubius'. Si introduzco 'i', me deberia de mostrar el streamer 'Rubius' e 'Ibai'.
*/
const streamers = [
    { name: 'Rubius', age: 32, gameMorePlayed: 'Minecraft' },
    { name: 'Ibai', age: 25, gameMorePlayed: 'League of Legends' },
    { name: 'Reven', age: 43, gameMorePlayed: 'League of Legends' },
    { name: 'AuronPlay', age: 33, gameMorePlayed: 'Among Us' }
];

const input = document.querySelector('[data-function="toFilterStreamers"]');

// Creamos los elementos y los añadimos al body
const lista = document.createElement("ul");
const titulo = document.createElement("h1");
document.body.appendChild(titulo);
document.body.appendChild(lista);

// Función para renderizar
function renderizar(streamerArray) {
    lista.innerHTML = ''; // limpiamos la lista

    // Actualizamos el título con lo que el usuario escribió
    titulo.innerHTML = streamerArray.length > 0 
        ? `Streamers encontrados con "${input.value || 'nada'}": ${streamerArray.length}`
        : `No se encontró ningún streamer con "${input.value}"`;

    streamerArray.forEach(streamer => {
        const li = document.createElement("li");
        li.textContent = streamer.name;
        lista.appendChild(li);
    });
}

// Mostrar todos al inicio
renderizar(streamers);

input.addEventListener('input', (e) => {
    const text = e.target.value.toLowerCase(); // Evento.elementoHTML.valor.minuscula
    const streamersFiltrados = streamers.filter(streamer =>
        streamer.name.toLowerCase().includes(text)
    );
    renderizar(streamersFiltrados);
});