import axios from "axios";

const API_BASE = "http://127.0.0.1:5000/api";

export const fetchHomeData = async () => {
  const res = await axios.get(`${API_BASE}/home`);
  return res.data;
};

export const fetchNews = async () => {
  const res = await axios.get(`${API_BASE}/news`);
  return res.data;
};

export const fetchBlogs = async () => {
  const res = await axios.get(`${API_BASE}/blogs`);
  return res.data;
};

export const fetchBooks = async () => {
  const res = await axios.get(`${API_BASE}/books`);
  return res.data;
};

export const fetchVideos = async () => {
  const res = await axios.get(`${API_BASE}/videos`);
  return res.data;
};

