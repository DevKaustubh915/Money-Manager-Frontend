import axios from "axios";


const axiosConfig = axios.create({
    baseURL: "http://localhost:8080/api/v1.0",
    headers: {
        "Content-Type": "application/json",
        Accept: "application/json"
    }
})