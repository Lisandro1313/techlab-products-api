import jwt from "jsonwebtoken";

export const login = (email, password) => {
  const validEmail = process.env.AUTH_EMAIL;
  const validPassword = process.env.AUTH_PASSWORD;

  // Comparamos las credenciales recibidas con las del usuario habilitado
  if (email !== validEmail || password !== validPassword) {
    const error = new Error("Credenciales invalidas");
    error.statusCode = 401;
    throw error;
  }

  const token = jwt.sign({ email }, process.env.JWT_SECRET, {
    expiresIn: "2h",
  });

  return token;
};
