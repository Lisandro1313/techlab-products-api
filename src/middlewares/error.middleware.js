export const errorHandler = (err, req, res, next) => {
  const status = err.statusCode || 500;

  // No exponemos detalles internos cuando es un error de servidor
  const message =
    status === 500 ? "Error interno del servidor" : err.message;

  if (status === 500) {
    console.error(err);
  }

  res.status(status).json({ message });
};
