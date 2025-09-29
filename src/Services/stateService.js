// // src/api/stateService.js
// import axiosInstance from "./axiosInstance";

// // Get all states
// export const getStates = () => axiosInstance.get("/state");

// // Add state
// export const addState = (data) => axiosInstance.post("/state", data);

// // Update state
// export const updateState = (id, data) => axiosInstance.put(`/state/${id}`, data);

// // Delete state
// export const deleteState = (id) => axiosInstance.delete(`/state/${id}`);


// // src/api/stateService.js// src/api/stateService.js
// import axiosInstance from "./axiosInstance";

// // Get all states
// export const getStates = () => axiosInstance.get("/state");

// // Get a specific state by ID
// export const getStateById = (id) => axiosInstance.get(`/state/${id}`);

// // Add a new state
// export const addState = (data) => axiosInstance.post("/state", data);

// // Update an existing state
// export const updateState = (id, data) => axiosInstance.put(`/state/${id}`, data);

// // Delete a state
// export const deleteState = (id) => axiosInstance.delete(`/state/${id}`);



// // src/api/stateService.js
// import axiosInstance from "./axiosInstance";

// export const getStates = () => {
//     return axiosInstance.get("/state");
// };

// export const addState = (data) => {
//     return axiosInstance.post("/state", data);
// };

// export const updateState = (id, data) => {
//     return axiosInstance.put(`/state/${id}`, data);
// };

// export const deleteState = (countryId, stateId) => {
//     return axiosInstance.delete(`/country/${countryId}/state/${stateId}`);
// };


import axiosInstance from "./axiosInstance";

export const getStates = () => {
    return axiosInstance.get("/state");
};

export const addState = (data) => {
    return axiosInstance.post("/state", data);
};

export const updateState = (id, data) => {
    return axiosInstance.put(`/state/${id}`, data);
};

export const deleteState = (stateId) => {
    return axiosInstance.delete(`/state/${stateId}`);
};
