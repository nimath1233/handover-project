import axios from "axios";
import { BASE_URL } from "./config.js";

const API_URL = `${BASE_URL}/api/suppliers`;

export const getSuppliers = () => axios.get(API_URL);
export const getSupplier = (id) => axios.get(`${API_URL}/${id}`);
export const addSupplier = (supplierData) => axios.post(API_URL, supplierData);
export const updateSupplier = (id, supplierData) => axios.put(`${API_URL}/${id}`, supplierData);
export const deleteSupplier = (id) => axios.delete(`${API_URL}/${id}`);
