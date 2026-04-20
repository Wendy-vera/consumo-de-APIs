const BASE_URL = 'http://localhost:3000';

export const http = {
    get: async (endpoint) => {
        const response = await fetch(`${BASE_URL}/${endpoint}`);
        if (!response.ok) throw new Error(`Error en GET ${endpoint}`);
        return await response.json();
    },
    delete: async (endpoint, id) => {
        const response = await fetch(`${BASE_URL}/${endpoint}/${id}`, {
            method: 'DELETE'
        });
        return response.ok;
    }
};