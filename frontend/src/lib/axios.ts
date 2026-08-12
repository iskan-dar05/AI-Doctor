import axios from 'axios';

let _getToken: (() => Promise<string | null>) | null = null;

function registerGetToken(fn: () => Promise<string | null>) {
    _getToken = fn;
}
const api = axios.create({
    baseURL: import.meta.env.VITE_BACKEND_URL,
    headers: {
        'Content-Type': 'application/json',
    },
});

api.interceptors.request.use(
    async (config) => {
        if (_getToken) {
            try {
                const token = await _getToken();
                if (token) {
                    // some axios types require casting to any to set headers
                    (config.headers as any).Authorization = `Bearer ${token}`;
                }
            } catch (e) {
                // ignore token retrieval errors
            }
        }
        return config;
    },
    (error) => Promise.reject(error)
);

export {
    api,
    registerGetToken
};





