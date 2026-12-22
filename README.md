# TaskFlow

TaskFlow is a full-stack task and project management application designed to help individuals and teams organize their work, manage projects, track progress, and plan tasks from one place.

The project is built with **ASP.NET Core Web API**, **React**, **TypeScript**, and **Microsoft SQL Server**. It also includes a Docker Compose setup to run the application and its database in containers.

## Features

- User registration and authentication
- JWT-based authentication
- Email confirmation
- Task and project management
- Task status and priority tracking
- Task planning and calendar views
- Progress tracking for projects
- API-based backend architecture
- SQL Server data persistence
- Docker Compose development setup

> Note: The feature set is evolving. Some areas of the application may still be under development.

## Tech Stack

### Backend
- C#
- ASP.NET Core Web API (.NET 10)
- Entity Framework Core 10
- ASP.NET Core Identity
- JWT Bearer Authentication
- SQL Server
- Swagger / OpenAPI

### Frontend
- React 19
- TypeScript
- Vite
- React Router
- TanStack Query
- Axios
- Bootstrap
- Material UI
- React Big Calendar
- Recharts

### Infrastructure
- Docker
- Docker Compose
- Microsoft SQL Server 2022
- Nginx

## Project Structure

```text
TaskFlowProject/
├── TaskFlow.Server/
│   ├── Controllers/
│   ├── ApplicationContext/
│   ├── Common/
│   ├── DataManagement/
│   ├── EmailServices/
│   ├── Migrations/
│   ├── Model/
│   ├── Dockerfile
│   └── Program.cs
├── taskflow.client/
│   ├── src/
│   ├── public/
│   ├── Dockerfile
│   ├── nginx.conf
│   └── package.json
├── docker-compose.yml
├── .env.example
└── TaskFlow.slnx
```

## Getting Started

### Prerequisites

To run the project locally, make sure you have:

- [Docker Desktop](https://www.docker.com/products/docker-desktop/) with Docker Compose
- [Git](https://git-scm.com/)
- [.NET 10 SDK](https://dotnet.microsoft.com/download/dotnet/10.0/) (for running the backend outside Docker)
- [Node.js](https://nodejs.org/) and npm (for running the frontend outside Docker)

### 1. Clone the repository

```bash
git clone https://github.com/seymanurhanzade/TaskFlowProject.git
cd TaskFlowProject
```

### 2. Configure environment variables

Create your local `.env` file from the example:

**Windows (PowerShell):**
```powershell
Copy-Item .env.example .env
```

**macOS / Linux:**
```bash
cp .env.example .env
```

Open `.env` and replace the placeholder values:

```env
SA_PASSWORD=YOUR_SQL_PASSWORD
JWT_KEY=YOUR_JWT_SECRET
EMAIL_USERNAME=YOUR_EMAIL
EMAIL_PASSWORD=YOUR_EMAIL_PASSWORD
```

Use your own values:
- `SA_PASSWORD`: SQL Server `sa` account password. Use a strong password that meets SQL Server password requirements.
- `JWT_KEY`: Secret key used by the application for JWT-related configuration.
- `EMAIL_USERNAME` and `EMAIL_PASSWORD`: SMTP account credentials used by the email service.

**Important:** Do not commit your real `.env` file or publish credentials. Keep secrets out of source control.

### 3. Run with Docker Compose

From the repository root, run:

```bash
docker compose up --build
```

Docker Compose starts the following services:

| Service | Description | Local address |
|---|---|---|
| Client | React frontend served by Nginx | http://localhost:8081 |
| Server | ASP.NET Core Web API | http://localhost:8080 |
| Database | SQL Server 2022 | localhost:1433 |

The backend waits for the database health check before starting.

To stop the containers:

```bash
docker compose down
```

To stop the containers and remove the persisted SQL Server volume as well:

```bash
docker compose down -v
```

> Warning: `docker compose down -v` deletes the database volume and its persisted data. Use it only when you intentionally want to reset the database.

## Running the Application Without Docker

You can also run the frontend and backend separately for development.

### Backend

1. Make sure SQL Server is available and update the connection string in your local configuration or user secrets.
2. Open the solution `TaskFlow.slnx` in Visual Studio, or navigate to the server project.
3. Restore packages and run the API:

```bash
dotnet restore
dotnet run --project TaskFlow.Server
```

The API's development launch URLs are defined by the project's launch settings. Check Swagger/OpenAPI there to explore the available endpoints.

### Frontend

Open another terminal:

```bash
cd taskflow.client
npm install
npm run dev
```

Vite prints the local development URL in the terminal.

## Configuration Notes

- Docker Compose reads its environment variables from the root `.env` file.
- The SQL Server container uses a named Docker volume (`sqlserver_data`) so database data persists when containers are stopped or recreated.
- The backend connects to the database through the Compose service name `database` when running inside Docker.
- The frontend container is served by Nginx.
- For local development, configure the frontend API URL and backend connection string according to your environment.

## Development

Useful frontend scripts (run inside `taskflow.client`):

```bash
npm run dev       # Start the Vite development server
npm run build     # Type-check and build the frontend
npm run lint      # Run ESLint
npm run preview   # Preview the production build
```

## Contributing

Contributions, suggestions, and bug reports are welcome.

1. Fork the repository.
2. Create a feature branch: `git checkout -b feature/your-feature`.
3. Commit your changes: `git commit -m "Add your feature"`.
4. Push the branch: `git push origin feature/your-feature`.
5. Open a pull request.

## License

No license has been specified for this repository yet. Unless a license is added, the default copyright restrictions apply.

---

Developed by [Şeyma Nur Hanzade](https://github.com/seymanurhanzade).
