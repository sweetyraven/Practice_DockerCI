# Sample Node Docker App

Minimal Node.js app for testing Docker builds and runs.

## Build

```bash
docker build -t sample-node-app .
```

## Run

```bash
docker run --rm -p 3000:3000 sample-node-app
```

Then open http://localhost:3000 or http://localhost:3000/health.

## Endpoints

- `/` basic response
- `/health` health check
- `/db` Postgres connectivity test (needs `DATABASE_URL`)
- `/cache` Redis set/get test (needs `REDIS_URL`)
