/**
 * @description This module provides functions to interact with the city API.
 * It includes functions to get, add, update, and delete city records.
 */
import axios from "axios";

const BASE_URL = "http://localhost:3002/city";

export const getCities = (limit = 5, page = 1, search = "") => {
    let query = `?_limit=${limit}&_page=${page}`;

    // Match exact or partial values in specific fields
    if (search) {
        query += `&countryName_like=${search}`; // change this to cityName_like or stateName_like
    }

    return axios.get(BASE_URL + query);
};

export const addCity = (data) => axios.post(BASE_URL, data);
export const updateCity = (id, data) => axios.put(`${BASE_URL}/${id}`, data);
export const deleteCity = (id) => axios.delete(`${BASE_URL}/${id}`);


// import axios from "axios";

// const BASE_URL = "http://localhost:3002/city"; // ✅ plural!

// export const getCities = (limit = 5, page = 1, search = "") => {
//     let query = `?_limit=${limit}&_page=${page}`;
//     if (search) query += `&q=${search}`;
//     return axios.get(BASE_URL + query);
// };

// export const addCity = (data) => axios.post(BASE_URL, data);
// export const updateCity = (id, data) => axios.put(`${BASE_URL}/${id}`, data);
// export const deleteCity = (id) => axios.delete(`${BASE_URL}/${id}`);

