const { Router } = require("express");
const { getAllFilms, createFilm, deleteFilm, updateFilm } = require("../controllers/films.controller");
const router = Router();

router.get("/", getAllFilms);
router.post("/", createFilm);
router.delete("/:id",deleteFilm);
router.put("/:id", updateFilm);

module.exports = router;
