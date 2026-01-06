const Movie = require('../models/movie');
// Obtener todas las películas
exports.getAllMovies = async (req, res) => {
try {
const movies = await Movie.find();
res.json(movies);
} catch (err) {
res.status(500).json({ message: err.message });
}
};

// Obtener una película por ID
exports.getMovieById = async (req, res) => {
try {
const movie = await Movie.findById(req.params.id);
if (movie == null) {
return res.status(404).json({ message: 'Película no encontrada' });
}
res.json(movie);
} catch (err) {
res.status(500).json({ message: err.message });
}
};

// Crear una nueva película
exports.createMovie = async (req, res) => {
const movie = new Movie({
titulo: req.body.titulo,
director: req.body.director,
año: req.body.año
});
try {
const newMovie = await movie.save();
res.status(201).json(newMovie);
} catch (err) {
res.status(400).json({ message: err.message });
}
};
// Actualizar una película
exports.updateMovie = async (req, res) => {
try {
const movie = await Movie.findById(req.params.id);
if (movie == null) {
return res.status(404).json({ message: 'Película no encontrada' });
}
if (req.body.titulo != null) {
movie.titulo = req.body.titulo;
}
if (req.body.director != null) {
movie.director = req.body.director;
}
if (req.body.año != null) {
movie.año = req.body.año;
}
// Actualizar una película CONTINUACIÓN
const updatedMovie = await movie.save();
res.json(updatedMovie);
} catch (err) {
res.status(400).json({ message: err.message });
}
};
exports.deleteMovie = async (req, res) => {
try {
// Busca y elimina la película por ID
const deletedMovie = await Movie.findByIdAndDelete(req.params.id);
// Si no se encuentra la película, devolver un error 404
if (!deletedMovie) {
return res.status(404).json({ message: 'Película no encontrada' });
}
res.status(200).json({ message: 'Película eliminada' }); // Respuesta exitosa
} catch (err) {
// Manejar errores
console.error('Error al eliminar la película:', err.message);
res.status(500).json({ message: 'Error al eliminar la película' });
}
};