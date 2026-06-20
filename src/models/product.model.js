import {
  collection,
  getDocs,
  getDoc,
  doc,
  addDoc,
  deleteDoc,
  updateDoc,
} from "firebase/firestore";
import { db } from "../config/firebase.js";

const COLLECTION = "products";
const productsRef = collection(db, COLLECTION);

export const findAll = async () => {
  const snapshot = await getDocs(productsRef);
  return snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
};

export const findById = async (id) => {
  const ref = doc(db, COLLECTION, id);
  const snapshot = await getDoc(ref);

  if (!snapshot.exists()) {
    return null;
  }

  return { id: snapshot.id, ...snapshot.data() };
};

export const create = async (product) => {
  const ref = await addDoc(productsRef, product);
  return { id: ref.id, ...product };
};

export const update = async (id, data) => {
  const ref = doc(db, COLLECTION, id);
  await updateDoc(ref, data);
  return { id, ...data };
};

export const remove = async (id) => {
  const ref = doc(db, COLLECTION, id);
  await deleteDoc(ref);
};
