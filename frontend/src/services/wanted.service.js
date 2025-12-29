import api from './api';

const getWantedPersons = async () => {
    const response = await api.get('/wanted/');
    return response.data;
};

const createWantedPerson = async (data) => {
    const response = await api.post('/wanted/', data);
    return response.data;
};

const wantedService = {
    getWantedPersons,
    createWantedPerson
};

export default wantedService;
