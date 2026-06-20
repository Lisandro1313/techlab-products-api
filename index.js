import express from "express";
import cors from "cors";
import bodyParser from "body-parser";
import "dotenv/config";

import productsRoutes from "./src/routes/products.routes.js";
import authRoutes from "./src/routes/auth.routes.js";
import { notFound } from "./src/middlewares/notFound.middleware.js";
import { errorHandler } from "./src/middlewares/error.middleware.js";

const app = express();
const PORT = process.env.PORT || 3000;

// Permite que los frontends de la empresa consuman la API sin problemas de CORS
app.use(cors());

// Interpreta el body de las peticiones en formato JSON
app.use(bodyParser.json());

// Rutas de la aplicacion
app.use("/api/products", productsRoutes);
app.use("/auth", authRoutes);

// Cualquier ruta no definida cae aca (404)
app.use(notFound);

// Manejador global de errores (400 / 401 / 403 / 500)
app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
