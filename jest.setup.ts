// Load environment variables for tests
import 'dotenv/config';

// Provide defaults if not set
process.env.API_BASE_URL = process.env.API_BASE_URL || 'https://reqres.in';
process.env.X_API_KEY = process.env.X_API_KEY || 'reqres-free-v1';

