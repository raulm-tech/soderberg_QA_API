/*export default {
  apiBaseUrl: "https://reqres.in/api",
  users: {
    valid: {
      email: "eve.holt@reqres.in",
      password: "cityslicka"
    },
    invalid: {
      email: "wrong@reqres.in",
      password: "badpass"
    }
  }
};*/

import { AppConfig } from "./types";




const config: AppConfig = {
  baseUrl: process.env.BASE_URL || "https://reqres.in/api",
  x_api_key: process.env.X_API_KEY || 'reqres-free-v1',
  users: {
    valid: {
      email: process.env.USER_EMAIL || "eve.holt@reqres.in",
      password: process.env.USER_PASSWORD || "cityslicka",
    },
    invalid: {
      email: process.env.USER_INVALID_EMAIL || "invalid@reqres.in",
      password: process.env.USER_INVALID_PASSWORD || "wrongpass",
    },
  },
};

export default config;