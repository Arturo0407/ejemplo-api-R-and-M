const contenedorPersonajes = document.getElementById('personajes-container');
const apiUrl = 'https://rickandmortyapi.com/api/character';

async function obtenerPersonajes() {
    try {
        const respuesta = await fetch(apiUrl);

        if (!respuesta.ok) {
            throw new Error(`Error: ${respuesta.status}`);
        }

        const datos = await respuesta.json();
        const personajes = datos.results; // La API devuelve los datos en la propiedad 'results'

        personajes.forEach(personaje => {
            const card = document.createElement('div');
            card.classList.add('personaje-card');

            card.innerHTML = `
                <img src="${personaje.image}" alt="Imagen de ${personaje.name}">
                <h2>${personaje.name}</h2>
                <p><strong>Especie:</strong> ${personaje.species}</p>
                <p><strong>Estado:</strong> ${personaje.status}</p>
            `;

            contenedorPersonajes.appendChild(card);
        });

    } catch (error) {
        console.error("Error al obtener los datos:", error);
        contenedorPersonajes.innerHTML = `<p>Ocurrió un error al cargar los personajes. Por favor, inténtalo de nuevo más tarde.</p>`;
    }
}

obtenerPersonajes();