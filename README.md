# Secure File Storage Web Application

A web application for user registration, sign-in, and authenticated file uploads. The project combines a React interface with Express route modules for account management and file storage.

> **Project status:** This repository contains the React client and backend route/middleware modules. The server entry point, database connection, model definitions, and backend dependency manifest are not included, so the complete application requires additional backend setup.

## Features

- **Account registration and login** — registration forms and backend password hashing with bcrypt.
- **Token-based authentication** — JWT issuance, token verification, and authentication middleware for uploads.
- **File upload interface** — file selection, upload progress, and status messages.
- **Local file storage** — Multer configuration for saving uploads and handling duplicate filenames.
- **Upload metadata** — backend logic for associating each uploaded file with its user, filename, path, MIME type, and size.

## Technology Stack

| Layer | Technologies |
| --- | --- |
| Frontend | React 18, React Router 6, CSS |
| API requests | Axios |
| Client tooling | Create React App / react-scripts |
| Backend modules | Node.js, Express, Multer |
| Authentication | JSON Web Tokens, bcryptjs |
| Persistence | Referenced User and File models; definitions and database setup are not included |

## Repository Structure

```text
.
├── client/
│   ├── public/               # Static client assets
│   ├── src/
│   │   ├── components/       # Login, signup, and upload interfaces
│   │   ├── App.js            # Application routes
│   │   └── index.js          # React entry point
│   ├── package.json
│   └── package-lock.json
├── middleware/
│   └── auth.js               # JWT verification and user lookup
├── auth.js                   # Registration, login, and verification routes
├── upload.js                 # Authenticated upload route
├── Upload1.js                # Additional upload component
├── Upload.css                # Additional upload styles
└── README.md
```

## Getting Started

### Run the React client

Install Node.js and npm, then clone the repository using a GitHub account with access:

```bash
git clone https://github.com/MohamedMegahed22/secure-file-storage-web-application.git
cd secure-file-storage-web-application/client
npm ci
npm start
```

Open **http://localhost:3000**. The client currently sends API requests to **http://localhost:5000**. Registration, login, and uploads require a working backend at that address.

### Complete the backend integration

To run the full application, provide:

1. An Express server entry point and a backend package manifest with the required dependencies.
2. Database connectivity and the `User` and `File` models referenced by the route modules.
3. A `JWT_SECRET` environment variable shared by token creation and verification.
4. Route mounts at `/api/auth` and `/api/upload`, JSON request parsing, and cross-origin configuration for the local client.
5. A writable `uploads/` directory and corrected module import paths for the chosen server folder structure.

The current root-level route files reference modules through `../models` and `../middleware`; these paths must be aligned with the final backend layout. No backend start command is provided because the server entry point is absent.

## API Overview

The included modules define the following intended API when mounted by an Express server:

| Method | Endpoint | Purpose | Authentication |
| --- | --- | --- | --- |
| POST | `/api/auth/signup` | Register a user | None |
| POST | `/api/auth/login` | Sign in and receive a JWT | None |
| GET | `/api/auth/verify` | Validate the current session | `x-auth-token` header |
| POST | `/api/upload` | Upload a file using the multipart field `file` | `x-auth-token` header |

Tokens issued by the login route expire after **one hour**. The upload module configures a **100 MiB** size limit and attempts to filter JPEG, JPG, PNG, GIF, PDF, DOC, and DOCX files by extension and MIME type. File-type handling should be tested against actual uploads before deployment.

## Client Commands

Run these commands inside `client/`:

| Command | Purpose |
| --- | --- |
| `npm start` | Start the development server |
| `npm test` | Start the interactive test runner |
| `npm run build` | Generate the production client build in `client/build/` |

These commands are defined in the client package manifest. A successful end-to-end run has not been verified for the current repository.

## Development Notes

The current implementation stores authentication tokens in browser local storage and uploaded files on the server filesystem. Encryption of stored files, file listing, download management, and deletion workflows are not implemented in the supplied modules.

Before production use, complete the backend, review authentication and upload validation, and add integration tests for registration, login, expired tokens, and file uploads. Keep secrets and uploaded user files out of version control.
