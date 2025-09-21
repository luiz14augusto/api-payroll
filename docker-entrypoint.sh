set -e

npx prisma generate

npx prisma migrate deploy

npm run seed || true

node dist/main.js
