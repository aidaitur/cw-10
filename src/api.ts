import axios from "axios";

const api = axios.create({
    baseURL: "https://cw-10-74f67-default-rtdb.europe-west1.firebasedatabase.app/"
});


export default api;
