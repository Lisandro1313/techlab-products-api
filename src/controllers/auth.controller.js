import * as authService from "../services/auth.service.js";

export const login = (req, res, next) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res
        .status(400)
        .json({ message: "Email y contraseña son requeridos" });
    }

    const token = authService.login(email, password);

    res.json({ token });
  } catch (error) {
    next(error);
  }
};
