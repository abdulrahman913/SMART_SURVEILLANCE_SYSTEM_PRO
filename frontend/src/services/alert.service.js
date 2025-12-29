import api from './api';

const getAlerts = async (params = {}) => {
    const response = await api.get('/alerts/', { params });
    return response.data;
};

const createAlert = async (alertData) => {
    const response = await api.post('/alerts/', alertData);
    return response.data;
};

const alertService = {
    getAlerts,
    createAlert
};

export default alertService;
