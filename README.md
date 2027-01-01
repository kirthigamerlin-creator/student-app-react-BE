# DataNest | Student Management System

DataNest is a responsive Student Management System built using **React.js and Vite**. It provides a user-friendly interface for managing student records and practicing MongoDB CRUD operations and query operators.

The application communicates with a separate **Node.js, Express.js, and MongoDB** backend through REST APIs.

## Features

### Student Management
- Add new students with name, age, course, and status.
- View all student records in a table.
- Edit existing student information.
- Delete individual student records.
- Display total, active, and completed student counts.

### Search and Filtering
- Search students by name.
- Filter students by course and status.
- Combine multiple filters to retrieve specific records.

### MongoDB Query Playground
Practice MongoDB query operators directly from the React interface.

Supported operators:

| Operator | Description |
|---|---|
| `$gt` | Greater than |
| `$lt` | Less than |
| `$in` | Match values from a list |
| `$exists` | Check whether a field exists |

## Technologies Used

- **React.js**: Frontend development
- **Vite**: Development and build tool
- **JavaScript (ES6+)**: Application logic
- **CSS3**: Responsive UI design
- **Axios**: REST API communication
- **Node.js & Express.js**: Backend API
- **MongoDB & Mongoose**: Database and data management

## Project Structure

    src/
    ├── assets/
    │   └── DN-logo.png
    ├── components/
    │   ├── Navbar.jsx
    │   ├── StatCard.jsx
    │   ├── StudentForm.jsx
    │   ├── StudentFilters.jsx
    │   ├── StudentTable.jsx
    │   └── QueryPlayground.jsx
    ├── services/
    │   ├── api.js
    │   └── studentService.js
    ├── App.css
    ├── App.jsx
    └── main.jsx

## Installation and Setup

### 1. Clone the Repository

    git clone YOUR_REPOSITORY_URL

    cd student-app-react-BE

### 2. Install Dependencies

    npm install

### 3. Configure Environment Variables

Create a `.env` file in the project root.

    VITE_API_URL=http://localhost:5000

Update the URL according to your backend configuration.

### 4. Start the Application

    npm run dev

Open the local development URL displayed in your terminal.

## Backend API Integration

The React application communicates with the Express backend using Axios.

| Method | Endpoint | Description |
|---|---|---|
| POST | `/students` | Fetch and filter students |
| POST | `/addStudent` | Add a student |
| PUT | `/updateStudent/:id` | Update student details |
| DELETE | `/deleteStudent/:id` | Delete a student |
| POST | `/queryStudents` | Execute MongoDB query operators |

The backend should be running before testing API-dependent features.

## Student Data Structure

Example student document:

    {
      "name": "Arun Kumar",
      "age": 22,
      "course": "MERN Stack",
      "status": "Active"
    }

## Application Workflow

1. The application fetches student records from the backend.
2. Users can add, edit, or delete student information.
3. Search and filter values are passed to the backend through query parameters.
4. Mongoose retrieves matching student records from MongoDB.
5. The React interface displays the updated results.
6. The Query Playground allows users to practice MongoDB operators.

## Project Purpose

This project was developed to practice full-stack web development concepts, including:

- React components, hooks, and state management
- REST API integration using Axios
- CRUD operations using Express.js
- MongoDB database operations using Mongoose
- Query operators and dynamic filtering
- Responsive frontend development

## Author

Developed as a hands-on MERN Stack learning project.