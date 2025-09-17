import { ApiFacade } from '../lib/apiFacade';
import { UserBuilder } from '../lib/userBuilder';
import { delay_default, delay_TimeOut, users, userslist_defaultReturn } from './testData/testData';
import User from '../models/User';



/*type Creds = { email: string; password?: string };
type TestConfig = { users: { valid: Creds; invalid: Creds } };
const typedConfig = config as TestConfig;*/

const api = new ApiFacade();

describe('Technical API Test - Users', () => {
  jest.setTimeout(30000);

  describe('/api/users/2', () => {
    it('should return user details with expected structure', async () => {
      const res = await api.getUser(2);
      expect(res.status).toBe(200);
      expect(res.data).toHaveProperty('data');
      const user = res.data.data;
      expect(user).toMatchObject({ id: 2, email: expect.any(String), first_name: expect.any(String), last_name: expect.any(String), avatar: expect.any(String) });
    });

  it('should return 404 error code owing to not existing user: 0', async () => {
    try{  
    const res = await api.getUser(0);
    } catch (err: any) {
      expect(err.response).toBeDefined();
      expect(err.response.status).toBe(404);
    }
  });
  });


  describe('/api/users (create)', () => {
    it('should create an user with valid name and job', async () => {
      const builder = new UserBuilder();
      const payload = builder.withName(users.valid.username).withJob(users.valid.job).build();
      const res = await api.createUser(payload.name ?? '', payload.job ?? '');
      expect([201, 200]).toContain(res.status);
      expect(res.data).toHaveProperty('id');
      expect(res.data.name).toBe(payload.name);
      expect(res.data.job).toBe(payload.job);
      expect(res.data).toHaveProperty('createdAt');
    });


    it('should validate when mandatory field name is empty', async () => {
      const builder = new UserBuilder();
      const payload = builder.withJob(users.valid.job).build();
      try{
        const res = await api.createUser(payload.name ?? '', payload.job ?? '');
      } catch (err: any) {
        expect(err.response).toBeDefined();
        expect(err.response.status).toBe(400);
      }
    });

    it('should validate when optional field job is empty', async () => {
      const builder = new UserBuilder();
      const payload = builder.withName(users.valid.username).build();
      const res = await api.createUser(payload.name ?? '', payload.job ?? '');
      expect([201, 200]).toContain(res.status);
      expect(res.data).toHaveProperty('id');
      expect(res.data.name).toBe(payload.name);
      expect(res.data.job).toBe(payload.job ?? '');
      expect(res.data).toHaveProperty('createdAt');
    });


    it('should validate invalid input when creating a user', async () => {
      const payload = new UserBuilder().withName('').withJob('').build();
      try{
        const res = await api.createUser(payload.name ?? '', payload.job ?? '');
      //const res = await api.createUser('', '');
      } catch (err: any) {
        expect(err.response).toBeDefined();
        expect(err.response.status).toBe(400);
      }
    });
  });

  describe('/api/users pagination', () => {
    it('should return page 2 with expected pagination fields and unique users across pages', async () => {
      const resPage2 = await api.listUsers(2);
      expect(resPage2.status).toBe(200);
      expect(resPage2.data).toHaveProperty('page');
      expect(resPage2.data).toHaveProperty('per_page');
      expect(resPage2.data).toHaveProperty('total');
      expect(resPage2.data).toHaveProperty('total_pages');
      expect(Array.isArray(resPage2.data.data)).toBe(true);

      const perPage = resPage2.data.per_page;
      expect(resPage2.data.data.length).toBeLessThanOrEqual(perPage);

      const resPage1 = await api.listUsers(1);
      const idsPage1 = resPage1.data.data.map((u: any) => u.id);
      const idsPage2 = resPage2.data.data.map((u: any) => u.id);
      const intersection = idsPage1.filter((id: number) => idsPage2.includes(id));
      expect(intersection.length).toBe(0);
    });




    it('list of users with 3 users per page and return page 2', async () => {
      const page = 2;
      const per_page = 3;
      const resPage = await api.listUsersPerPage(page, per_page);
      expect(resPage.status).toBe(200);
      expect(resPage.data).toHaveProperty('page');
      expect(resPage.data.page).toBe(page);
      expect(resPage.data.per_page).toBe(per_page);
      expect(resPage.data.total).toBe(userslist_defaultReturn.total);
      expect(resPage.data.data.length).toBeLessThanOrEqual(per_page)
      expect(resPage.data.total_pages).toBe(Math.ceil(userslist_defaultReturn.total / per_page));
    });




    it('list of users with 4 users per page without saying which page return', async () => {
      const per_page = 4;
      // by default the page should be 1
      const page = 1;
      const resPage = await api.listUsersPerPageWithoutPage(per_page);
      expect(resPage.status).toBe(200);
      expect(resPage.data).toHaveProperty('page');
      expect(resPage.data.page).toBe(page);
      expect(resPage.data.per_page).toBe(per_page);
      expect(resPage.data.total).toBe(userslist_defaultReturn.total);
      expect(resPage.data.data.length).toBeLessThanOrEqual(per_page)
      expect(resPage.data.total_pages).toBe(Math.ceil(userslist_defaultReturn.total / per_page));
    });



    it('list of users with default values for input values', async () => {
      const resPage = await api.listUsers();
      expect(resPage.status).toBe(200);
      expect(resPage.data).toHaveProperty('page');
      expect(resPage.data.page).toBe(userslist_defaultReturn.page);
      expect(resPage.data.per_page).toBe(userslist_defaultReturn.per_page);
      expect(resPage.data.total).toBe(userslist_defaultReturn.total);
      expect(resPage.data.total_pages).toBe(userslist_defaultReturn.total_pages);
      expect(resPage.data.data.length).toBeLessThanOrEqual(userslist_defaultReturn.per_page)
    });




    it('list of users when the page is bigger than number or users', async () => {
      // page should be bigger than total of users. That is why it is using total + 10
      const page = userslist_defaultReturn.total + 10;
      const resPage = await api.listUsersPerPage(page, userslist_defaultReturn.per_page);
      expect(resPage.status).toBe(200);
      expect(resPage.data).toHaveProperty('page');
      expect(resPage.data.page).toBe(page);
      expect(resPage.data.per_page).toBe(userslist_defaultReturn.per_page);
      expect(resPage.data.total).toBe(userslist_defaultReturn.total);
      // should be 0, owing to that page does not have any user
      expect(resPage.data.data.length).toBe(0)
      expect(resPage.data.total_pages).toBe(Math.ceil(resPage.data.total / resPage.data.per_page));
    });





    it('list of users when the page is bigger than number or users', async () => {
      // page should be bigger than total of users. That is why it is using total + 99999
      const per_page = userslist_defaultReturn.total + 99999;
      const resPage = await api.listUsersPerPage(userslist_defaultReturn.page, per_page);
      expect(resPage.status).toBe(200);
      expect(resPage.data).toHaveProperty('page');
      // It should be only one page with all the users
      expect(resPage.data.page).toBe(userslist_defaultReturn.page);

      expect(resPage.data.per_page).toBe(per_page);
      expect(resPage.data.total).toBe(userslist_defaultReturn.total);
      // should be the number of users which is resPage.data.total, owing to that page does not have any user
      expect(resPage.data.data.length).toBe(resPage.data.total)
      expect(resPage.data.total_pages).toBe(Math.ceil(resPage.data.total / resPage.data.per_page));
    });
  });





describe("/api/users with delay", () => {
  it("should respond in ~X seconds when delay=X", async () => {
    const start = Date.now();
    const res = await api.listUsersWithDelay(delay_default);
    const duration = Date.now() - start;

    expect(res.status).toBe(200);               
    expect(res.data).toHaveProperty("data");    

    expect(duration).toBeGreaterThanOrEqual(2500);
    expect(duration).toBeLessThanOrEqual(4000);
  });




  it("should timeout when delay is too high", async () => {
    const start = Date.now();

    try {
      const res = await api.listUsersWithDelay(delay_TimeOut);
      // if we get here, the request did not timeout as expected
      throw new Error("Expected request to timeout but it succeeded");
    } catch (err: any) {
      const duration = Date.now() - start;

      // Axios trigger an error with code = ECONNABORTED
      expect(err.code).toBe("ECONNABORTED");
    }
  });

  });


  describe('should fetch a list and get details of those user(s)', () => {
    it('should fetch a list and then get details for one user', async () => {
      const listRes = await api.listUsers();
      expect(listRes.status).toBe(200);

      const firstUserFromList = new User(listRes.data.data[0]);
      expect(firstUserFromList.hasValidEmailAndAvatar()).resolves.toBe(true);
      // fetch details for that user
      const detailRes = await api.getUser(firstUserFromList.id);
      expect(detailRes.status).toBe(200);
      const userFromDetail = new User(detailRes.data.data);
      // compare that the user from list and detail are the same
      expect(firstUserFromList.equals(userFromDetail)).toBe(true);
    });


    it('should fetch a list of users and all of them and getting them from API again same values are returned', async () => {
      const listRes = await api.listUsers();
      expect(listRes.status).toBe(200);
      const usersFromList = listRes.data.data.map((u: any) => new User(u));
     
      for (const user of usersFromList) {
        expect(user.hasValidEmailAndAvatar()).resolves.toBe(true);
        const detailRes = await api.getUser(user.id);
        expect(detailRes.status).toBe(200);
        const userFromDetail = new User(detailRes.data.data);
        expect(user.equals(userFromDetail)).toBe(true);
      }
    });

  });

    it('Ensuring POST of users and GET users', async () => {
      throw new Error('It make not sense to have a POST of users with userName and job. GET users request has other fields as id, email, first_name, last_name, avatar. So, it is not possible to compare them');
    });






});
