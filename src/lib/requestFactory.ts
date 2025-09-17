import { AxiosInstance } from 'axios';
import { createClient } from '../httpClient';

export class RequestFactory {
  static create(baseURL?: string): AxiosInstance {
    return createClient(baseURL);
  }
}
