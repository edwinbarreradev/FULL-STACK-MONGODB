const mongoose = require('mongoose');

const movieSchema = new mongoose.Schema({
    titulo: { type: String, required: true },
    director: { type: String, required: true },
    año: { type: Number, required: true }
});
// Omitir el campo_v de la salida JSON
    movieSchema.set('toJSON', {
        transform: (doc, ret, options) => {
            delete ret._V;
            return ret;
}
});
module.exports = mongoose.model('Movie', movieSchema);