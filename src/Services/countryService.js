
/**
 * @description Fetch countries with pagination and optional search
 * This service provides functions to interact with the country API endpoints.
 * It includes methods to get a list of countries, add a new country, update an existing country,
 * and delete a country. 
 * @param {number} limit - The number of countries to fetch per page.
 * @param {number} page - The page number to fetch.
 */
import axiosInstance from "./axiosInstance";

// Fetch countries with pagination and optional search
export const getCountries = (limit = 100, page = 1, search = "") => {
    const params = {
        limit,
        page,
    };

    if (search) {
        params.search = search;
    }

    return axiosInstance.get("/country", { params });
};
export const addCountry = (data) => {
    return axiosInstance.post("/country", data);
};

export const updateCountry = (id, data) => {
    return axiosInstance.put(`/country/${id}`, data);
};

export const deleteCountry = (id) => {
    return axiosInstance.delete(`/country/${id}`);
};