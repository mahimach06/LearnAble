# LearnAble

Building mathematical confidence, one step at a time.

## About the Project

LearnAble is a full-stack web application developed for my SOEN 287 Web Programming course at Concordia University.

The goal of LearnAble is to help students understand mathematical concepts rather than simply memorize answers. Students can work through step-by-step explanations, practice mathematical problems, track their progress and manage personal study goals at their own pace.

## Developer

Mahima Chowdhury

SOEN 287 - Web Programming
Concordia University - Fall 2026

## Features

- User registration and login
- Personalized learning dashboard
- Ten interactive mathematics lessons
- Step-by-step mathematical explanations
- Previous and next step navigation
- Interactive practice questions
- Hints and immediate answer feedback
- Persistent learning progress tracking
- Prevention of duplicate lesson completion
- Personal study goal management
- Full CRUD functionality
- Responsive user interface

## Mathematics Lessons

1. Addition
2. Subtraction
3. Multiplication
4. Division
5. Fractions
6. Order of Operations
7. Linear Equations
8. Percentages
9. Quadratic Equations
10. Systems of Equations

## Study Goal Management

Students can organize their learning through personal study goals.

- Create: Add a new study goal.
- Read: View existing study goals.
- Update: Edit a goal or change its status.
- Delete: Remove a study goal.

Goals are saved to the user's account and remain available after refreshing the page.

## Technologies Used

- HTML5
- CSS3
- JavaScript
- Node.js
- JSON file storage
- Git and GitHub

## Project Structure

```text
LearnAble/
    public/
        index.html
        styles.css
        app.js
    data/
        users.json
    server.js
    package.json
    package-lock.json
    .gitignore
```

The data directory and users.json file are generated locally and excluded from GitHub to protect user information.

## Security

- Password hashing using Node.js crypto and random salts
- Session-based authentication
- HttpOnly session cookies
- Protected API routes
- Per-user authorization
- Server-side input validation
- Safe display of user-generated content using textContent

## How to Run the Application

Node.js must be installed before running the application.

Clone the repository:

```bash
git clone https://github.com/mahimach06/LearnAble.git
```

Navigate to the application folder:

```bash
cd LearnAble/LearnAble
```

Install dependencies:

```bash
npm install
```

Start the server:

```bash
npm start
```

Open the following address in a web browser:

http://localhost:3000

Create an account to access the learning dashboard.

## Limitations and Future Improvements

The current version uses predefined mathematics lessons and JSON file storage.

Future improvements could include:

- Additional mathematics topics
- Randomized practice questions
- More detailed learning statistics
- Server-side practice answer verification
- Database integration
- Adaptive learning recommendations

## Course Information

This project was developed as part of the SOEN 287 Solo-Founder MVP course project at Concordia University.
