# Mini Social Media App (MySQL + Sequelize)

A complete **mini social media** web app (frontend + Express.js backend + MySQL/Sequelize) with:
- User auth (register/login)
- User profiles with photo and bio
- Create/edit/delete posts (with optional image)
- Comments on posts
- Like/unlike posts
- Follow/unfollow users
- Feed of followed users
- Responsive modern UI with gradients and soft shadows

## Tech stack
- Frontend: HTML, CSS, JavaScript (in `/frontend`)
- Backend: Node.js, Express.js with Sequelize (in `/backend`)
- Database: MySQL (connection configured in `/database/connection.js`)
- Uploads: `/public/uploads`

## Quick start (local)
1. Unzip the project.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create a `.env` file at project root (see `.env.example`) and set:
   ```
   PORT=5000
   MYSQL_HOST=localhost
   MYSQL_USER=root
   MYSQL_PASSWORD=
   MYSQL_DB=mini_social
   JWT_SECRET=your_jwt_secret
   ```
   (You said your MySQL user is `root` with no password; the example uses that.)
4. Ensure MySQL server is running and the database `mini_social` exists or allow the app to create it.
5. Start the server:
   ```bash
   npm start
   ```
6. Open the frontend files (e.g. `frontend/index.html`) in your browser. The backend API is available at `http://localhost:5000/api`.

## Notes
- Uploaded images are stored in `/public/uploads`.
- This project is a learning/demo app. Do **not** use it as-is in production — review security, validation, and input sanitization for production use.
