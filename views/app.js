//instanciamos el objeto express
const express = require("express");
const app = express();

//para trabajar con rutas relativas usamos esto
const path = require("path");

//puerto por donde escucha el servidor
const port = 3000;

// Configuración de archivos estáticos
app.use(express.static(path.join(__dirname, "public")));

// Configuración del motor de vistas EJS
app.set("view engine", "ejs");

// Aseguramos que Express sepa dónde buscar las vistas (carpeta 'views')
app.set("views", path.join(__dirname, "views"));

// RUTA 1: Renderizar vista con EJS
app.get("/saludo", (req, res) => {
    res.render("saludo", { nombre: "Ana" });
});

// RUTA 2: Suma con parámetros
app.get("/suma/:a/:b", (req, res) => {
    const a = Number(req.params.a);
    const b = Number(req.params.b);

    res.send(`La suma de ${a} y ${b} es ${a + b}`);
});

// RUTA 3: JSON de números pares
app.get("/pares", (req, res) => {
    const pares = [];

    for (let i = 1; i <= 10; i++) {
        if (i % 2 === 0) pares.push(i);
    }

    res.json(pares); 
});

// Arrancar el servidor
app.listen(port, () => {
    console.log(`Servidor corriendo en http://localhost:${port}`);
});
