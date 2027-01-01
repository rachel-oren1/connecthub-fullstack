# ConnectHub

A React-based web application for managing personal tasks, posts, comments, albums, and photos through a local REST API powered by JSON Server.

Developed as Project 6 for the React + Node + MySQL course at the Jerusalem College of Technology.

## Features

- **Authentication:** Login, registration, profile completion, user information, and logout.
- **Todos:** Create, edit, delete, search, sort, and mark tasks as completed.
- **Posts:** Browse personal and public posts, search by ID or title, and manage personal posts.
- **Comments:** View comments, add new comments, and edit or delete personal comments.
- **Albums:** Browse, create, and delete personal albums.
- **Photos:** View, add, edit, and delete photos, with paginated loading and an end-of-list message.
- **Navigation:** Informative URLs and route-based navigation using React Router.
- **User experience:** Form validation, loading indicators, error messages, and retry options.

## Technologies

| Technology | Purpose |
| --- | --- |
| React | Component-based user interface |
| React Router | Client-side routing |
| JavaScript | Application logic and asynchronous operations |
| Fetch API | REST API communication |
| JSON Server | Local REST API and JSON data persistence |
| Vite | Frontend development environment |
| CSS | Application styling |
| Local Storage | Client-side session persistence |

## Project Structure

```text
Project 6/
├── client/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   │   ├── albums/
│   │   │   │   └── photos/
│   │   │   ├── auth/
│   │   │   ├── home/
│   │   │   ├── posts/
│   │   │   │   └── comments/
│   │   │   └── todos/
│   │   ├── context/
│   │   ├── hooks/
│   │   ├── layout/
│   │   ├── services/
│   │   ├── utils/
│   │   ├── App.jsx
│   │   ├── AppRouter.jsx
│   │   ├── App.css
│   │   ├── index.css
│   │   └── main.jsx
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
└── server/
    ├── db.json
    └── package.json
```

## Architecture

- `components/` — Feature-specific UI components and styles.
- `context/` — Shared application state.
- `hooks/` — Reusable stateful logic and resource management.
- `layout/` — Shared page structure and navigation.
- `services/` — Communication with the REST API.
- `utils/` — Reusable utility functions, including validation and route construction.
- `AppRouter.jsx` — Application route configuration.
- `server/db.json` — Local application data.

The project separates presentation, state management, and API communication to improve readability, maintainability, and code reuse.

## Getting Started

### Prerequisites

- Node.js
- npm

### 1. Start the server

From the project root, open a terminal and run:

```bash
cd server
npm install
npm run json-server
```

The default API address is `http://localhost:3000`.

### 2. Start the client

Open a second terminal from the project root and run:

```bash
cd client
npm install
npm run dev
```

Open the URL printed by Vite (typically `http://localhost:5173`). Keep both terminals running while using the application.

## REST API Resources

| Endpoint | Resource |
| --- | --- |
| `/users` | User accounts and profiles |
| `/todos` | User tasks |
| `/posts` | User posts |
| `/comments` | Post comments |
| `/albums` | User albums |
| `/photos` | Album photos |

The local API uses a JSON database inspired by [JSONPlaceholder](https://jsonplaceholder.typicode.com/).

## Data and Authentication

This application is an educational project. Authentication and ownership checks are implemented on the client side and should not be considered production-grade security. JSON Server is used as a development API rather than a secure production backend.

## Academic Context

Project 6 — React + Node + MySQL  
Jerusalem College of Technology  
Academic year 2026–2027
