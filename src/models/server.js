const express = require('express');
const cors = require('cors');


class Server {

    constructor() {
        this.port = process.env.PORT || 8080;
        this.app = express();


        this.filmsPath = "/films";
        this.usersPath = "/users";

        this.routes();
    }

    listen() {
        this.app.listen(this.port, () => {
            console.log(`Servidor corriendo en el puerto ${this.port}`);
        });
    }

    routes() {

        this.app.use(express.json());
        this.app.use(cors());

        this.app.use(this.filmsPath, require("../routes/films.route"));
        this.app.use(this.usersPath, require("../routes/users.route"));



        this.app.get(/.*/, function (req, res) {
            res.status(404).json({
                msg: "Ruta no encontrada",
            });
        });
    }

}

module.exports = Server;