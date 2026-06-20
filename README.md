# API REST de Productos - TechLab

API para administrar el catalogo de productos del cliente. Permite leer, crear y
eliminar productos, con una capa de autenticacion basada en JWT y los datos
guardados en Firestore (Firebase).

## Tecnologias

- Node.js + Express
- Firebase / Firestore
- JSON Web Token (jsonwebtoken)
- CORS, body-parser, dotenv

## Estructura

```
proyectofinal/
├── index.js                 punto de entrada y configuracion del servidor
├── .env                     variables de entorno (no se sube al repo)
└── src/
    ├── config/              conexion a Firebase
    ├── routes/              definicion de rutas
    ├── controllers/         reciben la peticion y arman la respuesta
    ├── services/            logica de negocio y validaciones
    ├── models/              acceso a Firestore
    └── middlewares/         autenticacion, 404 y manejo de errores
```

## Instalacion

```bash
npm install
```

Copiar `.env.example` a `.env` y completar los datos. Las credenciales de
Firebase se obtienen desde la consola de Firebase, en
**Configuracion del proyecto > Tus apps > SDK de Firebase**.

En Firestore hay que crear una coleccion llamada `products` y cargar el primer
documento para darle estructura, por ejemplo:

```json
{
  "name": "Teclado mecanico",
  "description": "Switches rojos, retroiluminado",
  "price": 25000,
  "stock": 10,
  "category": "perifericos"
}
```

## Ejecutar

```bash
npm run start
```

El servidor queda escuchando en `http://localhost:3000`.

## Endpoints

### Autenticacion

| Metodo | Ruta          | Descripcion                                  |
| ------ | ------------- | -------------------------------------------- |
| POST   | `/auth/login` | Recibe email y password, devuelve el token   |

Ejemplo de body:

```json
{
  "email": "admin@techlab.com",
  "password": "admin1234"
}
```

### Productos

| Metodo | Ruta                    | Protegida | Descripcion                  |
| ------ | ----------------------- | --------- | ---------------------------- |
| GET    | `/api/products`         | No        | Lista todos los productos    |
| GET    | `/api/products/:id`     | No        | Devuelve un producto por ID  |
| POST   | `/api/products/create`  | Si        | Crea un producto             |
| DELETE | `/api/products/:id`     | Si        | Elimina un producto por ID   |

Para las rutas protegidas hay que enviar el token en el header:

```
Authorization: Bearer <token>
```

## Codigos de estado

- `200 / 201` peticion correcta
- `400` faltan datos o el body es invalido
- `401` no se envio el token
- `403` el token es invalido o expiro
- `404` ruta o producto inexistente
- `500` error interno o Firestore no responde
