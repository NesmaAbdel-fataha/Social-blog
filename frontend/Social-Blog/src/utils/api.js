// src/utils/api.js
import axios from "axios";

//const API_URL = "/api"; // لو عاملة Proxy في vite.config.js للبورت 3000
//import axios from "axios";

export const api = axios.create({
  baseURL: "http://localhost:3000/api", // بدّليها حسب السيرفر عندك
});
const handleSubmit = async (e) => {
  e.preventDefault();
  try {
    const response = await api.post("/auth/register", {
      username,
      password,
    });
    console.log(response.data);
  } catch (error) {
    console.log(error);
  }
};



// export const loginUser = async (userData) => {
//   try {
//     const res = await axios.post(`${API_URL}/auth/login`, userData);
//     return res.data;
//   } catch (error) {
//     throw error.response?.data || { message: "Something went wrong" };
//   }
// };

// ====== Comments API ======
// export const createComment = async (token, commentData) => {
//   try {
//     const res = await axios.post(`${API_URL}/comments`, commentData, {
//       headers: { Authorization: `Bearer ${token}` },
//     });
//     return res.data;
//   } catch (error) {
//     throw error.response?.data || { message: "Something went wrong" };
//   }
// };

// export const getAllComments = async (token) => {
//   try {
//     const res = await axios.get(`${API_URL}/comments`, {
//       headers: { Authorization: `Bearer ${token}` },
//     });
//     return res.data;
//   } catch (error) {
//     throw error.response?.data || { message: "Something went wrong" };
//   }
// };

//export const updateComment = async (token, id, text) => {
//   try {
//     const res = await axios.put(`${API_URL}/comments/${id}`, { text }, {
//       headers: { Authorization: `Bearer ${token}` },
//     });
//     return res.data;
//   } catch (error) {
//     throw error.response?.data || { message: "Something went wrong" };
//   }
// };

// export const deleteComment = async (token, id) => {
//   try {
//     const res = await axios.delete(`${API_URL}/comments/${id}`, {
//       headers: { Authorization: `Bearer ${token}` },
//     });
//     return res.data;
//   } catch (error) {
//     throw error.response?.data || { message: "Something went wrong" };
//   }
// };
