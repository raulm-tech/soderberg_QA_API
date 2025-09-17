export interface AppConfig {
  baseUrl: string;
  x_api_key: string;
  users: {
    valid: {
      email: string;
      password: string;
    };
    invalid: {
      email: string;
      password: string;
    };
  };
}