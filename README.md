# SOP Technical API Test

This project contains automated API tests (TypeScript + Jest) for https://reqres.in using axios.

How to run

1. Install dependencies:

```powershell
npm install
```

2. (Optional) Configure environment variables. You can create a `.env` file in the project root or export variables in your shell.

Example `.env`:

```text
API_BASE_URL=https://reqres.in
X_API_KEY=reqres-free-v1
```

3. Run tests and generate HTML report:

```powershell
npm test
```

Report will be at `reports/test-report.html`.

Notes
- Tests are in `src/tests`.
- Environment variables `API_BASE_URL` and `X_API_KEY` are supported; they default to `https://reqres.in` and `reqres-free-v1` respectively.
