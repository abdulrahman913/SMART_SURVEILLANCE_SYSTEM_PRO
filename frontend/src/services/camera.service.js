import api from './api';

const getCameras = async () => {
    const response = await api.get('/cameras/');
    return response.data;
};

const getCameraById = async (id) => {
    const response = await api.get(`/cameras/${id}/`);
    return response.data;
};

const addCamera = async (cameraData) => {
    const response = await api.post('/cameras/', cameraData);
    return response.data;
};

const updateCamera = async (id, cameraData) => {
    const response = await api.put(`/cameras/${id}/`, cameraData);
    return response.data;
};

const deleteCamera = async (id) => {
    const response = await api.delete(`/cameras/${id}/`);
    return response.data;
};

export default {
    getCameras,
    getCameraById,
    addCamera,
    updateCamera,
    deleteCamera,
};
