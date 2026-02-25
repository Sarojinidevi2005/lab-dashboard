import axios from 'axios';

const API = axios.create({
    baseURL: 'http://localhost:5000/api',
    headers: {
        'Content-Type': 'application/json'
    }
});

// Lab registration API functions
export const labAPI = {
    // Register a new lab
    registerLab: async (labData) => {
        try {
            const response = await API.post('/labs/register', labData);
            return response.data;
        } catch (error) {
            console.error('Registration API Error:', error);
            throw error;
        }
    },
    
    // Get all registered labs
    getAllLabs: async () => {
        try {
            const response = await API.get('/labs/all');
            return response.data;
        } catch (error) {
            console.error('Fetch Labs API Error:', error);
            throw error;
        }
    },
    
    // Health check
    checkHealth: async () => {
        try {
            const response = await API.get('/health');
            return response.data;
        } catch (error) {
            console.error('Health Check Error:', error);
            throw error;
        }
    }
};

export default API;