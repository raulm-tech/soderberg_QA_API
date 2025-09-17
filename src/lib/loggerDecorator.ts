import { AxiosInstance, AxiosRequestConfig, AxiosResponse } from 'axios';

export class LoggerDecorator {
  constructor(private client: AxiosInstance) {}

  async get(url: string, config?: AxiosRequestConfig): Promise<AxiosResponse> {
    // simple before/after logging
    // console.debug(`GET ${url}`);
    const res = await this.client.get(url, config);
    // console.debug(`GET ${url} -> ${res.status}`);
    return res;
  }

  async post(url: string, data?: any, config?: AxiosRequestConfig): Promise<AxiosResponse> {
    // console.debug(`POST ${url} body=${JSON.stringify(data)}`);
    const res = await this.client.post(url, data, config);
    // console.debug(`POST ${url} -> ${res.status}`);
    return res;
  }

}
