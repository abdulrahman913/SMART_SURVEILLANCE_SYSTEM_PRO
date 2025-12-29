import api from './api';

const login = async (username, password) => {
    try {
        const response = await api.post('/auth/login/', { username, password });
        if (response.data.access) {
            localStorage.setItem('token', response.data.access);
            localStorage.setItem('user', JSON.stringify(response.data.user));
        }
        return response.data;
    } catch (error) {
        throw error.response ? error.response.data : { detail: 'Network error' };
    }
};

const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
};

const getCurrentUser = () => {
    return JSON.parse(localStorage.getItem('user'));
};

const requestPasswordReset = async (email) => {
    try {
        const response = await api.post('/auth/password-reset/request/', { email });
        return response.data;
    } catch (error) {
        throw error.response ? error.response.data : { detail: 'Network error' };
    }
};

const verifyResetToken = async (uidb64, token) => {
    try {
        const response = await api.get(`/auth/password-reset/verify/${uidb64}/${token}/`);
        return response.data;
    } catch (error) {
        throw error.response ? error.response.data : { detail: 'Network error' };
    }
};

const confirmPasswordReset = async (uidb64, token, password, passwordConfirm) => {
    try {
        const response = await api.post('/auth/password-reset/confirm/', {
            uidb64,
            token,
            password,
            password_confirm: passwordConfirm
        });
        return response.data;
    } catch (error) {
        throw error.response ? error.response.data : { detail: 'Network error' };
    }
};

export default {
    login,
    logout,
    getCurrentUser,
    requestPasswordReset,
    verifyResetToken,
    confirmPasswordReset
};
