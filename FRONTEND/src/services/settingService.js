import axios from "axios";
import { BASE_URL } from "./config.js";

const API_URL = `${BASE_URL}/api/settings`;

export const getSettings = () => axios.get(API_URL);
export const updateSettings = (data) => axios.put(API_URL, data);
