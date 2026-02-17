import axios from "axios";




const api = axios.create({
  baseURL: "https://api.balldontlie.io/v1",
  headers: {
    Authorization: "064869c0-43c6-44de-9cb9-12fc46b63a94",
  },
});

export default api;
