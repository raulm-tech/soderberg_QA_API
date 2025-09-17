import axios, { AxiosInstance, AxiosRequestConfig } from 'axios';

export function createClient(baseURL?: string) {
  const envBase = process.env.API_BASE_URL || baseURL || 'https://reqres.in';
  const apiKey = process.env.X_API_KEY || 'reqres-free-v1';

  const config: AxiosRequestConfig = {
    baseURL: envBase,
    headers: {
      'Content-Type': 'application/json',
      'x-api-key': apiKey
    },
    timeout: 10000
  };

  const instance: AxiosInstance = axios.create(config);

  // simple response interceptor to unwrap data and handle errors consistently
  instance.interceptors.response.use(
    (res) => res,
    (err) => {
      return Promise.reject(err);
    }
  );

  return instance;
}
