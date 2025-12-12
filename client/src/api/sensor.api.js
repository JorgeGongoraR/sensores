import axios from "axios";

const sensorApi = axios.create({
  baseURL: "http://localhost:8000",
});

export const getAllSensors = () =>
  sensorApi.get("/sensores/api/v1/sensor/");

export const getSensor = (id) =>
  sensorApi.get(`/sensores/api/v1/sensor/${id}/`);

export const createSensor = (sensorData) =>
  sensorApi.post("/sensores/api/v1/sensor/", sensorData);

export const updateSensor = (id, sensorData) =>
  sensorApi.put(`/sensores/api/v1/sensor/${id}/`, sensorData);

export const deleteSensor = (id) =>
  sensorApi.delete(`/sensores/api/v1/sensor/${id}/`);
