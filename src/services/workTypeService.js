import axios from "axios";

const WORKTYPE_API_URL = "/api/worktypes";

export const createWorkType = (worktype) => {
  return axios.post(WORKTYPE_API_URL, worktype);
};

export const getAllWorkTypes = () => {
  return axios.get(WORKTYPE_API_URL);
};

export const getWorkTypeById = (id) => {
  return axios.get(`${WORKTYPE_API_URL}/${encodeURIComponent(id)}`);
};

export const updateWorkType = (worktype) => {
  return axios.put(WORKTYPE_API_URL, worktype);
};

export const deleteWorkType = (id) => {
  return axios.delete(`${WORKTYPE_API_URL}/${encodeURIComponent(id)}`);
};