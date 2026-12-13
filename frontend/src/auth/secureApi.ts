import {ApiConfig, HttpClient} from "@/src/api/http-client.ts";
import {keycloak} from "./keycloak"

const apiConfig: ApiConfig = {
    baseURL: import.meta.env.VITE_API_URL || "http://localhost:8080",
    securityWorker: async () => {
        try {
            await keycloak.updateToken(30);
        } catch (e) {
            await keycloak.login();
        }
        return {
            headers: {
                Authorization: `Bearer ${keycloak.token}`
            }
        }
    }
}

export function SecureApi<T extends HttpClient>(Api: new (config: ApiConfig) => T): T {
    const api = new Api(apiConfig);
    api.instance.interceptors.response.use(undefined, (error) => {
        if (error.response?.status === 401) keycloak.login();
        return Promise.reject(error);
    });
    return api;
}