import axios from "axios";

const axiosInstance = axios.create({
   baseURL: "http://localhost:3000/api",
   validateStatus: () => true ,
   withCredentials: true
});

export default axiosInstance;