import axios from "axios";
import { BASE_URL } from "./config.js";

const API_URL = `${BASE_URL}/api/dashboard`;

export const getDashboardSummary = () => axios.get(`${API_URL}/summary`);
