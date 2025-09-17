import { ApiFacade } from '../lib/apiFacade';
import { UserBuilder } from '../lib/userBuilder';
//import { users } from "./testData/testData";
import config from '../config';


/*type Creds = { email: string; password?: string };
type TestConfig = { users: { valid: Creds; invalid: Creds } };
const typedConfig = config as TestConfig;*/

const api = new ApiFacade();

describe('Technical API Test - login', () => {
  jest.setTimeout(30000);

  describe('/api/login', () => {
    it('should login successfully with valid credentials', async () => {
        const {email, password} = config.users.valid;
        const res = await api.login(email, password);
        expect(res.status).toBe(200);
        expect(res.data).toHaveProperty('token');
        expect(typeof res.data.token).toBe('string');
    });

    it('should fail login with invalid credentials (accept token or error due to API behavior)', async () => {
      const {email, password} = config.users.invalid;
      try{
        const res = await api.login(email, password);
        fail("Expected request to fail, but it succeeded");
      } catch (err: any) {
        expect(err.response).toBeDefined();
        expect(err.response.status).toBe(400);
        expect(err.response.data).toHaveProperty('error');
      }
    });

    it('should return 400 when missing password', async () => {
      try {
        const {email, password} = config.users.valid;
        const res = await api.login(email);
        //await api.login('eve.holt@reqres.in');
        fail('Request should have failed due to missing password');
      } catch (err: any) {
        expect(err.response).toBeDefined();
        expect(err.response.status).toBe(400);
        expect(err.response.data).toHaveProperty('error');
      }
    });

    it('should return 400 when missing email', async () => {
      try {
        const {email, password} = config.users.valid;
        const res = await api.login("", password);
        //await api.login('eve.holt@reqres.in');
        fail('Request should have failed due to missing password');
      } catch (err: any) {
        expect(err.response).toBeDefined();
        expect(err.response.status).toBe(400);
        expect(err.response.data).toHaveProperty('error');
      }
    });

    it('should return 400 when missing email AND password', async () => {
      try {
        const res = await api.login("");
        //await api.login('eve.holt@reqres.in');
        fail('Request should have failed due to missing password');
      } catch (err: any) {
        expect(err.response).toBeDefined();
        expect(err.response.status).toBe(400);
        expect(err.response.data).toHaveProperty('error');
      }
    });

  });

});
