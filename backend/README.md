# PreviCare backend (Node 18+, MySQL 8)

1. npm install
2. Fill .env (empty values fall back to: port 5000, localhost MySQL, user root, database previcare, origin http://localhost:5173)
3. npm run db    (creates the database and tables)
4. npm run dev

Frontend: create frontend/.env with VITE_API_URL=http://localhost:5000 and restart it.

Routes: POST /contact, POST /applications (multipart), GET /health
Admin (header x-admin-key): GET /admin/applications, /admin/messages, /admin/applications/:id/cv  (?page=2)
CVs are saved in uploads/ (not public). Behind a reverse proxy, set Express "trust proxy" for the rate limit.
