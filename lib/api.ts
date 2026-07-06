import axios from "axios";

const api = axios.create({
  baseURL: "https://admin.reactcommerce.top/api",
});

export default api; 