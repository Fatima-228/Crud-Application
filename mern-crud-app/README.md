# MERN CRUD Application

This is a simple MERN stack web application that performs CRUD (Create, Read, Update, Delete) operations using a JSON file as the database.

## Project Structure

```
mern-crud-app
├── backend
│   ├── controllers
│   │   └── itemController.js
│   ├── models
│   │   └── itemModel.js
│   ├── routes
│   │   └── itemRoutes.js
│   ├── data
│   │   └── db.json
│   ├── app.js
│   └── package.json
├── frontend
│   ├── public
│   │   └── index.html
│   ├── src
│   │   ├── components
│   │   │   ├── ItemForm.js
│   │   │   └── ItemList.js
│   │   ├── App.js
│   │   ├── index.js
│   │   └── package.json
└── README.md
```

## Getting Started

### Prerequisites

- Node.js
- npm (Node Package Manager)

### Installation

1. Clone the repository:

   ```
   git clone <repository-url>
   cd mern-crud-app
   ```

2. Install backend dependencies:

   ```
   cd backend
   npm install express body-parser
   ```

3. Install frontend dependencies:

   ```
   cd frontend
   npm install react react-dom
   ```

### Running the Application

1. Start the backend server:

   ```
   cd backend
   node app.js
   ```

2. Start the frontend application:

   ```
   cd frontend
   npm start
   ```

### Usage

- The application allows you to create, read, update, and delete items.
- Use the form in the frontend to add new items.
- The list of items will be displayed below the form.
- You can update or delete items from the list.

### License

This project is licensed under the MIT License.