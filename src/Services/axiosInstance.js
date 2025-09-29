// // src/api/axiosInstance.js

// import axios from "axios";

// // Base configuration for Axios
// const axiosInstance = axios.create({
//     baseURL: "https://68763c0a814c0dfa653b3b85.mockapi.io/api/v1", // ✅ Your API base URL
//     headers: {
//         "Content-Type": "application/json",
//     },
// });

// export default axiosInstance;


// src/api/axiosInstance.js



// import axios from "axios";

// const axiosInstance = axios.create({
//     baseURL: "https://68763c0a814c0dfa653b3b85.mockapi.io/api/v1",
//     headers: {
//         "Content-Type": "application/json",
//     },
// });

// export default axiosInstance;



// // src/api/axiosInstance.js
// import axios from "axios";

// const axiosInstance = axios.create({
//     baseURL: "https://68763c0a814c0dfa653b3b85.mockapi.io/api/v1",
//     headers: {
//         "Content-Type": "application/json",
//     },
// });

// export default axiosInstance;



// // src/api/axiosInstance.js
// import axios from "axios";

// const axiosInstance = axios.create({
//     baseURL: "https://68763c0a814c0dfa653b3b85.mockapi.io/api/v1", // Update to your API URL
//     headers: {
//         "Content-Type": "application/json",
//     },
// });

// export default axiosInstance;


import axios from "axios";

/**
 * @description Axios instance for making API requests.
 * This instance is configured with a base URL and default headers.
 * It can be used throughout the application to make HTTP requests.
 * @example
 * // Making a GET request
 * axiosInstance.get('/users')
 *     .then(response => {
 *         console.log(response.data);
 *     })
 *     .catch(error => {
 *         console.error('Error fetching users:', error);
 *     });
 
 */
const axiosInstance = axios.create({
    baseURL: "https://68763c0a814c0dfa653b3b85.mockapi.io/api/v1",
    headers: {
        "Content-Type": "application/json",
    },
});

export default axiosInstance;