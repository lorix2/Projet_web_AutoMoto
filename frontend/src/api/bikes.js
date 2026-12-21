import api from "./api";

export const getAllBikes = async () => {
  const response = await api.get("/bikes/");
  return response.data;
};

export const createBike = async (bikeData) => {
  const { data } = await api.post('/bikes/', bikeData);
  return data;
};
