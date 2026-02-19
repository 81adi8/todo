# PERN To-Do List Application

A modern, full-stack To-Do application built with the PERN stack (PostgreSQL, Express, React, Node.js). This application is designed to be deployed with an AWS RDS PostgreSQL database.

## Prerequisites

- Node.js (v14 or later)
- npm (v6 or later)
- PostgreSQL Database (Local or AWS RDS)

## Project Structure

- `client/`: Frontend React application (created with Vite)
- `server/`: Backend Node.js/Express API

## Setup Instructions

### 1. Database Setup (AWS RDS or Local)

#### AWS RDS Setup

1.  Create a PostgreSQL instance on AWS RDS.
2.  Ensure the security group allows inbound traffic on port `5432` from your IP address (or 0.0.0.0/0 for testing, but restrict for production).
3.  Connect to your RDS instance using a tool like pgAdmin or `psql`.
4.  Run the commands in `server/database.sql` to create the database and table schema.

#### Local Setup

1.  Ensure local PostgreSQL service is running.
2.  Run the commands in `server/database.sql`.

### 2. Backend Setup (`server`)

1.  Navigate to the server directory:
    ```bash
    cd server
    ```
2.  Install dependencies:
    ```bash
    npm install
    ```
3.  Configure Environment Variables:
    - Open `server/.env` and update the values with your actual database credentials.
    - **Important:** If using AWS RDS, set `DB_HOST` to your RDS endpoint.
    ```env
    DB_USER=your_db_username
    DB_PASSWORD=your_db_password
    DB_HOST=your_aws_rds_endpoint.us-east-1.rds.amazonaws.com
    DB_PORT=5432
    DB_NAME=todo_database
    PORT=5000
    ```
4.  Start the server:
    ```bash
    node index.js
    ```
    You should see: `Server has started on port 5000`.

### 3. Frontend Setup (`client`)

1.  Open a new terminal and navigate to the client directory:
    ```bash
    cd client
    ```
2.  Install dependencies:
    ```bash
    npm install
    ```
3.  Start the development server:
    ```bash
    npm run dev
    ```
4.  Open your browser and navigate to `http://localhost:5173`.

## Features

- **Create To-Dos**: Add tasks quickly.
- **Read To-Dos**: View your list in a modern, glassmorphic UI.
- **Update To-Dos**: Edit task descriptions and toggle completion status.
- **Delete To-Dos**: Remove completed tasks.
- **Responsive Design**: Works on desktop and mobile.

## Troubleshooting

- **Database Connection Error**:
  - Check your `.env` credentials.
  - Ensure your IP is whitelisted in the AWS RDS Security Group.
  - If using SSL, the current configuration in `server/db.js` includes `rejectUnauthorized: false` to allow self-signed certificates common in some RDS setups.

- **CORS Errors**:
  - The server is configured to allow CORS (`app.use(cors())`). Ensure your client is running on a different port than the server.
