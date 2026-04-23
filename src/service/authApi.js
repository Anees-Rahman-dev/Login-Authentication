

import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:3008",
});

export const registerUser = (data) => API.post("/Users", data);

export const loginUser = (email, password) =>
  API.get(`/Users?email=${email}&password=${password}`);

export const getUserById = (id) => API.get(`/users/${id}`);

export const checkUsernameExists = (username) =>
  API.get(`/Users?username=${username}`);

export default API;