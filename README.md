# Travel Journal Full Stack Web Application

## Overview

Travel Journal is a CRUD (Create, Read, Update, Delete) web application for recording, managing, and sharing travel experiences. Users can add posts about their journeys, authors are managed separately, and comments can be made on each post. The app uses Node.js, Express, MongoDB (with Mongoose), and EJS for the frontend, styled with Bootstrap and custom CSS.

## Features

- **Add, edit, and delete travel posts**
- **Manage authors** (add, view, list)
- **View and add comments for each post**
- Responsive and clean UI with EJS and Bootstrap
- MongoDB integration using Mongoose schemas and validation
- Seed script for initial data population
- .env configuration for secure database connection

## Folder Structure

```
project-root/
│
├── data/                # Seed data for database
│   ├── authors.js
│   ├── comments.js
│   └── posts.js
│
├── models/              # Mongoose schemas
│   ├── Author.js
│   ├── Comment.js
│   └── Post.js
│
├── public/              # Static files (CSS, images)
│   └── style.css
│
├── views/               # EJS templates
│   ├── partials/
│   │   └── header.ejs
│   ├── author.ejs
│   ├── authors.ejs
│   ├── create-author.ejs
│   ├── create-post.ejs
│   ├── edit-post.ejs
│   ├── index.ejs
│   ├── not-found.ejs
│   └── post.ejs
│
├── seed/                # Seeding script
│   └── seed.js
│
├── .env                 # Environment variables (MongoDB URI)
├── server.js            # Main server file
└── package.json         # NPM dependencies and scripts
```

## Setup Instructions

1. **Clone the repository and install dependencies:**
    ```
    npm install
    ```

2. **Create a `.env` file in the root directory:**
    ```
    MONGO_URI='****'
    ```

3. **Seed the database with initial data:**
    ```
    node seed/seed.js
    ```

4. **Start the development server:**
    ```
    npm start
    ```

5. **Open your browser and go to:**
    ```
    http://localhost:3000
    ```

## Usage

- Add authors before creating posts. Each post must be assigned to an author.
- Posts can be created, edited, and deleted.
- Comments are displayed under each post.
- Use the navigation bar to access posts and authors.

## Technologies Used

- Node.js
- Express.js
- MongoDB & Mongoose
- EJS (Embedded JavaScript Templates)
- Bootstrap 5
- CSS

## Notes

- The `.env` file is required to connect to your MongoDB database and should not be committed to version control.
- The seed script will erase and repopulate the database—use with caution if you have production data.
- All CRUD routes are protected against errors and will render a 404 page if data is missing.

## Author

Developed by Carlo Ulangco  
For educational purposes and assessment at the Australian Institute of Advanced Studies.
