const apiUrl = 'http://localhost:3000/api/movies';

document.addEventListener('DOMContentLoaded', () => {
    const moviesTableBody = document.querySelector('#moviesTable tbody');
    const movieFormContainer = document.querySelector('#movieFormContainer');
    const movieForm = document.querySelector('#movieForm');
    const addMovieBtn = document.querySelector('#addMovieBtn');
    const cancelBtn = document.querySelector('#cancelBtn');
    const submitBtn = document.querySelector('#submitBtn');
    const formTitle = document.querySelector('#formTitle');
    const movieIdInput = document.querySelector('#movieId');
    const titleInput = document.querySelector('#title');
    const directorInput = document.querySelector('#director');
    const yearInput = document.querySelector('#year');

    // Cargar y mostrar las películas
    const loadMovies = async () => {
        const response = await fetch(apiUrl);
        const movies = await response.json();
        moviesTableBody.innerHTML = '';
        movies.forEach(movie => {
            const row = document.createElement('tr');
            row.innerHTML = `
                <td>${movie.titulo}</td>
                <td>${movie.director}</td>
                <td>${movie.año}</td>
                <td>
                    <button class="button2" onclick="editMovie('${movie._id}')">Editar</button>
                    <button class="button3" onclick="deleteMovie('${movie._id}')">Eliminar</button>
                </td>
            `;
            moviesTableBody.appendChild(row);
        });
    };

    // Mostrar formulario para agregar película
    addMovieBtn.addEventListener('click', () => {
        formTitle.textContent = 'Agregar Película';
        submitBtn.textContent = 'Agregar';
        movieForm.reset(); // Limpia el formulario de una mejor manera
        movieIdInput.value = '';
        movieFormContainer.classList.remove('hidden');
    });

    // Mostrar formulario para editar película
    window.editMovie = async (id) => {
        const response = await fetch(`${apiUrl}/${id}`);
        const movie = await response.json();
        formTitle.textContent = 'Editar Película';
        submitBtn.textContent = 'Actualizar';
        movieIdInput.value = movie._id;
        titleInput.value = movie.titulo;
        directorInput.value = movie.director;
        yearInput.value = movie.año;
        movieFormContainer.classList.remove('hidden');
    };

    // Enviar formulario (Agregar o Actualizar)
    movieForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const movie = {
            titulo: titleInput.value,
            director: directorInput.value,
            año: parseInt(yearInput.value, 10)
        };

        const id = movieIdInput.value;
        const method = id ? 'PUT' : 'POST';
        const url = id ? `${apiUrl}/${id}` : apiUrl;

        await fetch(url, {
            method: method,
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(movie)
        });

        movieFormContainer.classList.add('hidden');
        loadMovies();
    });

    // Cancelar formulario
    cancelBtn.addEventListener('click', () => {
        movieFormContainer.classList.add('hidden');
    });

    // Eliminar película
    window.deleteMovie = async (id) => {
        if (confirm('¿Estás seguro de que quieres eliminar esta película?')) {
            await fetch(`${apiUrl}/${id}`, {
                method: 'DELETE'
            });
            loadMovies();
        }
    };

    // Carga inicial de las películas
    loadMovies();
});