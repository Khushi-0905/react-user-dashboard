/**
 * @description This module provides functions to interact with the user API.
 * It includes functions to get, add, update, and delete user records.
 */

import axios from 'axios';

const API_BASE_URL = 'https://dummyjson.com';

const api = axios.create({
    baseURL: API_BASE_URL,
    headers: {
        'Content-Type': 'application/json',
    },
});

export default api;

