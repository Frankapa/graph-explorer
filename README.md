# Graph Explorer

Graph Explorer is a full-stack knowledge graph application built with **React, TypeScript, Node.js, Express, and Neo4j/CognoDB**.

The application allows users to explore relationships between developers, projects, and technologies through a graph-based interface.

## Features

* Browse all developers
* Browse projects
* Browse technologies
* Search developers, projects, and technologies
* View detailed developer profiles
* View a developer's skills and projects
* Explore technologies used across a developer's projects
* Find similar developers based on shared skills
* Visualize relationships in the knowledge graph
* Health-check endpoint for backend/database connectivity
* Production deployment with Vercel and Render


## Tech Stack

### Frontend

* React
* TypeScript
* Vite
* Lucide React
* CSS

### Backend

* Node.js
* Express
* TypeScript
* CORS
* dotenv
* Neo4j Driver

### Database

* Neo4j / CognoDB
* OpenCypher

### Deployment

* Frontend: Vercel
* Backend: Render

## API Endpoints

### Developers

```text
GET /api/developers
GET /api/developers/:id
GET /api/developers/:id/technologies
GET /api/developers/:id/similar
```

### Projects

```text
GET /api/projects
```

### Technologies

```text
GET /api/technologies
GET /api/technologies/:name/network
```

### Graph

```text
GET /api/graph
```

### Health

```text
GET /api/health
```

## Running Locally

### Backend

From the project root:

```bash
npm install
npm run dev
```

The backend runs on:

```text
http://localhost:5000
```

### Frontend

Open another terminal:

```bash
cd client
npm install
npm run dev
```

The frontend will be available through the Vite development server.

## Production Demo

Frontend:

https://graph-explorer-five.vercel.app/

Backend:

https://graph-explorer-api.onrender.com/

## Design Approach

The project uses a graph database because the primary data model consists of relationships between entities such as developers, projects, and technologies.

Neo4j makes relationship traversal and graph-oriented queries natural, particularly for features such as:

* Multi-hop relationship traversal
* Finding technologies used by projects
* Finding developers with shared skills
* Exploring connected entities

The backend separates database configuration, Cypher queries, and API routes to keep the application organized and maintainable.
