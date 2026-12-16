import api from "./api";

export const getAllBikes = async () => {
  const response = await api.get("/bikes/");
  return response.data;
};
