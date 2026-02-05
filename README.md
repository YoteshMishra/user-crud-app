# User Management Application

A simple and clean User Management application built with React.  
The app allows users to add, edit, and delete user details using a reusable form and displays the data in a responsive table layout.

---

## Purpose of the Project

This project was built to practice and demonstrate:
- React functional components
- State management using hooks
- Controlled form inputs
- Reusable components
- Basic CRUD operations
- Responsive UI using Bootstrap

---

## Features

- Add a new user
- Edit existing user details
- Delete a user
- Reusable form for both create and update actions
- Responsive table layout
- Clean and readable component structure

---

## Tech Stack

- React (Hooks, Functional Components)
- JavaScript (ES6+)
- Bootstrap 5
- REST API integration (for create and update operations)

---

```bash
## Project Setup Steps

### 1. Clone the Repository 

git clone <repository-url>


### 2. Navigate to the Project Folder

cd user-management-app


### 3. Install Dependencies

npm install


### 4. Start the Application

npm run dev


### To Run JSON Server:

npx json-server --watch db.json --port 3001


The application will run on:

http://localhost:3001


### Application Flow
The user fills out the form with details such as first name, last name, phone number, and email.

On clicking Save User, the data is submitted and added to the user list.

Clicking Edit loads the selected user’s data back into the form.

Clicking Update User updates the existing record.

Clicking Delete removes the user from the list.


### Input Form Details

The form uses controlled input fields for better state handling and validation.

Fields included:

First Name

Last Name

Phone Number

Email Address

The same form is reused for both adding and editing users to avoid duplication of logic.


### Component Overview

UserForm

Handles all input fields

Manages form state using useState

Supports both create and update operations

Performs basic required-field validation

UserList

Displays users in a table format

Provides Edit and Delete actions for each user

Uses Bootstrap classes for layout and responsiveness


### UI and Responsiveness

Bootstrap is used for styling and layout

Inputs are styled using form-control

Buttons use contextual Bootstrap styles

Table layout adapts well across screen sizes


### Folder Structure (Simplified)

user-crud-app/
├── node_modules/
├── public/
├── src/
│   ├── api/
│   │   └── userApi.js
│   │
│   ├── components/
│   │   ├── UserForm.jsx
│   │   └── UserList.jsx
│   │
│   ├── config/
│   │   └── userFormConfig.js
│   │
│   ├── hooks/
│   │   └── useUsers.js
│   │
│   ├── pages/
│   │   └── Home.jsx
│   │
│   ├── App.css
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
│
├── .gitignore
├── db.json
├── eslint.config.js
├── index.html
├── package-lock.json
├── package.json
├── README.md
├── tailwind.config.js
└── vite.config.js



### Possible Improvements

Add proper form validation and error messages

Improve mobile responsiveness using grid layout

Add search and filter functionality

Store data using local storage or backend database

Add pagination for large user lists



### Conclusion

This project focuses on writing clean and maintainable React code while implementing real-world CRUD functionality.


