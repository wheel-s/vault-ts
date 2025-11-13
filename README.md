# Vault-ts
A modern, TypeScript-powered backend that simulates [StreamVault][https://github.com/wheel-s/Stream-Vault] platform - a secure vault system for orginizing and storing user-uploaded videos, image, and files.
it uses Pg, Drizzle ORM, and node.js.

## ⛏️ Setup

1. Clone the repo  ``` git clone https://github.com/wheel-s/vault-ts.git```
2. Install dependencies ``` npm install```
3. Create a .env file in the root
```
DATABASE_URL = your pg connection string
WT_SECRET = your_super_secret_key
REDIS_URL = redis://localhost:6379
MAX_FILE_FILE = 1003323
USER_QUOTA = 10* 1024* 1024
 ```
4. Run migrations ``` npm run db:generate && nom run db:migrate```
5. Start development server ``` npm run dev ```


