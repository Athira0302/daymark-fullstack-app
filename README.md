# Daymark – Full-Stack Task Management Application

Daymark is a full-stack task management application that allows users to create, view, and manage their daily tasks. It is built using React.js, Node.js, Express.js, and MongoDB, with Docker and Docker Compose for containerization.

## 🚀 Features

- Create and manage tasks.
- View all saved tasks.
- Update task completion status.
- Delete tasks.
- RESTful API using Express.js.
- MongoDB database integration.
- Docker-based containerization.
- Multi-container application setup using Docker Compose.

## 🛠️ Technologies Used

### Frontend
- React.js
- HTML
- CSS
- Axios

### Backend
- Node.js
- Express.js
- Mongoose
- REST API

### Database
- MongoDB

### DevOps & Tools
- Docker
- Docker Compose
- Git
- GitHub

## 📁 Project Structure

```text
daymark-fullstack-app/
│
├── backend/
│   ├── models/
│   │   └── Task.js
│   ├── routes/
│   │   └── taskroutes.js
│   ├── Dockerfile
│   ├── .dockerignore
│   ├── package.json
│   └── server.js
│
├── frontend/
│   ├── public/
│   ├── src/
│   ├── Dockerfile
│   ├── .dockerignore
│   └── package.json
│
├── docker-compose.yml
├── .gitignore
└── README.md
```

## ⚙️ Prerequisites

Make sure you have installed:

- [Node.js](https://nodejs.org/)
- [Docker Desktop](https://www.docker.com/products/docker-desktop/)
- [Git](https://git-scm.com/)
- A MongoDB database (MongoDB Atlas or a locally hosted MongoDB instance).

## 🐳 Run the Application Using Docker

### 1. Clone the repository

```bash
git clone https://github.com/Athira0302/daymark-fullstack-app.git
```

### 2. Navigate to the project directory

```bash
cd daymark-fullstack-app
```

### 3. Configure environment variables

Create a `.env` file inside the `backend` directory.

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
```

Replace the placeholder with your actual MongoDB connection string.

**Important:** Never upload your actual `.env` file or database credentials to GitHub.

### 4. Build and start containers

```bash
docker compose up -d --build
```

This command builds the frontend and backend Docker images and starts the containers.

### 5. Access the application

| Component | URL |
|---|---|
| Frontend | http://localhost:3000 |
| Backend API | http://localhost:5000 |
| Backend health check | http://localhost:5000/ |

### 6. Stop the application

```bash
docker compose down
```

## 🔌 API Endpoints

Base URL: `http://localhost:5000`

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/tasks` | Retrieve all tasks |
| POST | `/api/tasks` | Create a new task |
| PUT | `/api/tasks/:id` | Update a task |
| DELETE | `/api/tasks/:id` | Delete a task |

## 🐋 Docker Commands

Useful Docker Compose commands:

```bash
# Build and start containers
docker compose up -d --build

# View running containers
docker compose ps

# View application logs
docker compose logs

# View backend logs
docker compose logs backend

# View frontend logs
docker compose logs frontend

# Stop and remove containers
docker compose down
```

## 🔄 Application Architecture

```text
       User
        |
        v
  React Frontend
        |
        | HTTP Requests (Axios)
        v
  Express.js Backend
        |
        | Mongoose
        v
     MongoDB
```

Docker Compose manages the frontend and backend containers, while MongoDB provides persistent task storage.

## 🎯 Project Objective

The main objective of Daymark is to develop a full-stack web application while learning and implementing containerization using Docker.

This project demonstrates:

- Frontend and backend integration.
- REST API development.
- Database connectivity.
- Docker image creation.
- Container management.
- Multi-container orchestration using Docker Compose.
- Version control and collaboration using Git and GitHub.

## 👩‍💻 Author

**Athira Raj**

GitHub: [Athira0302](https://github.com/Athira0302)

---

⭐ If you find this project useful, feel free to explore the repository and contribute!
