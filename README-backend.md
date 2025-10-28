Backend (Node.js + Express + MongoDB)

Setup:
1. Create .env file (copy .env.example) and set MONGO_URI (MongoDB connection string).
2. Install dependencies: npm install
3. Run dev server: npm run dev  (requires nodemon installed as devDependency)

API routes:
POST   /api/tasks       - create task (body: { title, description })
GET    /api/tasks       - list tasks (optional query: status=Pending|Completed, q=search)
PUT    /api/tasks/:id   - update task (body: { title, description, status })
DELETE /api/tasks/:id   - delete task
