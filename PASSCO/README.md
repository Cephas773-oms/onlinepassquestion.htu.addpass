# Ho Technical University Past Questions Platform

A modern web platform for browsing, searching, and managing past examination questions for Ho Technical University.

## Features

- Searchable database of past questions by faculty, department, course, and year
- User authentication for students and admins
- Admin dashboard for uploading, editing, and managing past questions
- Download or view questions online
- Bookmark favorite questions
- Discussion/comments per question
- Analytics dashboard for views and downloads
- Scalable React + Node.js + MongoDB architecture

## Stack

- Frontend: React, Vite, HTML, CSS, JavaScript
- Backend: Node.js, Express, MongoDB, Mongoose
- Authentication: JWT
- File storage: AWS S3 integration ready

## Setup

1. Copy environment variables from `.env.example` and update values.
2. Install dependencies:
   - `cd server && npm install`
   - `cd client && npm install`
3. Start the backend and frontend:
   - `cd server && npm run dev`
   - `cd client && npm run dev`

## Notes

- Admin users are identified by the `role` field.
- File uploads are handled using AWS S3; you can replace `AWS_S3_BUCKET` with another provider if desired.
- Insert the school logo into `client/src/assets/logo.svg` or update the `NavBar` component.
