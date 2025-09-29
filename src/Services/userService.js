/**
 * @description This file contains the user service functions for managing user data.
 * It includes functions to get all users, get a user by ID, create a new user
 * @requires axios for making HTTP requests.
 */
import api from "./api";
// Fetch all users with optional pagination
export const getAllUsers = ({ limit = 5, skip = 0 }) => {
    const params = new URLSearchParams();
    if (limit) params.append("limit", limit);
    if (skip) params.append("skip", skip);

    return api({
        method: 'GET',
        url: `/users?${params.toString()}`,
    });
};

// Get single user by ID
export const getUserById = (id) => {
    return api({
        method: 'GET',
        url: `/users/${id}`,
    });
};

// Create a new user
export const createUser = (requestData) => {
    return api({
        method: 'POST',
        url: '/users',
        data: requestData,
    });
};

// Update an existing user
export const updateUser = (id, requestData) => {
    return api({
        method: 'PUT',
        url: `/users/${id}`,
        data: requestData,
    });
};

// Delete user by ID 
export const deleteUser = (id) => {
    return api({
        method: 'DELETE',
        url: `/users/${id}`,
    });
};
