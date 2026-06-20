import * as productModel from "../models/product.model.js";

export const getProducts = () => {
  return productModel.findAll();
};

export const getProductById = async (id) => {
  const product = await productModel.findById(id);

  if (!product) {
    const error = new Error("No existe un producto con ese ID");
    error.statusCode = 404;
    throw error;
  }

  return product;
};

export const createProduct = async (data) => {
  const { name, price } = data;

  // Validacion minima antes de guardar en la base
  if (!name || price === undefined) {
    const error = new Error("El nombre y el precio son obligatorios");
    error.statusCode = 400;
    throw error;
  }

  const newProduct = {
    name,
    description: data.description ?? "",
    price: Number(price),
    stock: data.stock ?? 0,
    category: data.category ?? "general",
    createdAt: new Date().toISOString(),
  };

  return productModel.create(newProduct);
};

export const deleteProduct = async (id) => {
  // Si no existe, getProductById lanza el 404
  await getProductById(id);
  await productModel.remove(id);
};
