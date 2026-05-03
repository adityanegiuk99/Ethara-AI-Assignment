# Team Task Manager

A production-ready collaborative task management platform with projects, members, role-based access control, task assignment, dashboard metrics, and Railway deployment support.

## Tech Stack

- React + Vite
- Tailwind CSS
- Node.js + Express
- MongoDB + Mongoose
- JWT authentication
- bcrypt password hashing
- Zod validation
- Railway deployment

## Features

- Signup and login with JWT authentication
- Secure password hashing with bcrypt
- Project creation with creator as Admin
- Admin-only member management
- Task creation, assignment, priority, due date, and status tracking
- Member-only access to assigned work
- Dashboard metrics for totals, statuses, users, and overdue tasks
- Clean REST API with validation and error middleware

## Local Setup

### Backend

```bash
cd backend
cp .env.example .env
npm install
npm run dev
```

### Frontend

```bash
cd frontend
cp .env.example .env
npm install
npm run dev
```

## Environment Variables

### Backend

```env
PORT=8080
MONGODB_URI=mongodb://localhost:27017/team-task-manager
JWT_SECRET=replace-with-a-long-random-secret
JWT_EXPIRES_IN=7d
CLIENT_URL=http://localhost:5173
NODE_ENV=development
```

### Frontend

```env
VITE_API_URL=http://localhost:8080/api
```

## API Documentation

### Auth

| Method | Endpoint | Description |
| --- | --- | --- |
| POST | `/api/auth/signup` | Register a user |
| POST | `/api/auth/login` | Login a user |
| GET | `/api/auth/me` | Get current user |

### Projects

| Method | Endpoint | Description |
| --- | --- | --- |
| POST | `/api/projects` | Create project |
| GET | `/api/projects` | List user projects |
| GET | `/api/projects/:projectId` | Get project |
| PATCH | `/api/projects/:projectId` | Update project, Admin only |
| DELETE | `/api/projects/:projectId` | Delete project, Admin only |
| POST | `/api/projects/:projectId/members` | Add member, Admin only |
| DELETE | `/api/projects/:projectId/members/:userId` | Remove member, Admin only |

### Tasks

| Method | Endpoint | Description |
| --- | --- | --- |
| GET | `/api/tasks/my-tasks` | List assigned tasks |
| POST | `/api/tasks/projects/:projectId/tasks` | Create task, Admin only |
| GET | `/api/tasks/projects/:projectId/tasks` | List project tasks |
| PATCH | `/api/tasks/:taskId` | Update task |
| DELETE | `/api/tasks/:taskId` | Delete task, Admin only |

### Dashboard

| Method | Endpoint | Description |
| --- | --- | --- |
| GET | `/api/dashboard/summary` | Get dashboard metrics |

## Railway Deployment

1. Push this repository to GitHub.
2. Create a Railway project.
3. Add a MongoDB service.
4. Add a backend service from GitHub with root directory `/backend`.
5. Set backend variables:

```env
PORT=8080
MONGODB_URI=${{Mongo.MONGO_URL}}
JWT_SECRET=replace-with-production-secret
JWT_EXPIRES_IN=7d
CLIENT_URL=https://your-frontend-url.railway.app
NODE_ENV=production
```

6. Add a frontend service from GitHub with root directory `/frontend`.
7. Set frontend variable:

```env
VITE_API_URL=https://your-backend-url.railway.app/api
```

8. Use `npm run start` as the start command for both services if Railway does not auto-detect it.

## Demo Video Script

Hi, this is the Team Task Manager application, a collaborative task platform built with React, Express, MongoDB, JWT authentication, and deployed on Railway.

First, users can sign up and log in. Passwords are hashed with bcrypt, and private routes are protected with JWT tokens.

After login, users can create projects. The creator automatically becomes the Admin. Admins can add or remove members and choose whether a member is an Admin or regular Member.

Inside each project, Admins can create tasks, assign them to project members, set due dates, choose priority, and track status across To Do, In Progress, and Done.

Members can view the projects they belong to and update the status of their assigned tasks only, while Admins can manage all project tasks.

The dashboard shows total tasks, tasks grouped by status, tasks per user, and overdue tasks, giving the team a quick progress overview.

The application is deployed on Railway using separate backend, frontend, and MongoDB services with secure environment variables.
