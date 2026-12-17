import axios from "axios";

const WORK_API_URL = "/work";

export const createWork = (work) => {
  return axios.post(WORK_API_URL, work);
};

export const getAllWorks = () => {
  return axios.get(WORK_API_URL);
};

export const getWorkById = (id) => {
  return axios.get(`${WORK_API_URL}/${encodeURIComponent(id)}`);
};

export const updateWork = (work) => {
  return axios.put(WORK_API_URL, work);
};

export const deleteWork = (id) => {
  return axios.delete(`${WORK_API_URL}/${encodeURIComponent(id)}`);
};