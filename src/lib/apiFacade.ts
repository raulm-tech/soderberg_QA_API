import { RequestFactory } from './requestFactory';
import { LoggerDecorator } from './loggerDecorator';
import { userslist_defaultReturn } from '../tests/testData/testData';

export class ApiFacade {
  private client = new LoggerDecorator(RequestFactory.create());

  async login(email: string, password?: string) {
    const payload: any = { email };
    if (password !== undefined) payload.password = password;
    return this.client.post('/api/login', payload);
  }

  async getUser(id: number) {
    return this.client.get(`/api/users/${id}`);
  }

  async createUser(name: string, job: string) {
    return this.client.post('/api/users', { name, job });
  }

  async listUsers(page = userslist_defaultReturn.page) {
    return this.client.get(`/api/users?page=${page}`);
  }

  async listUsersPerPage(page = userslist_defaultReturn.page, per_page = userslist_defaultReturn.per_page) {
    return this.client.get(`/api/users?page=${page}&per_page=${per_page}`);
  }

    async listUsersPerPageWithoutPage( per_page = userslist_defaultReturn.per_page) {
    return this.client.get(`/api/users?per_page=${per_page}`);
  }

  async listUsersWithDelay(delay = 0) {
    return this.client.get(`/api/users?delay=${delay}`);
  }
}
