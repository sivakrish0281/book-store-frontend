# 📚 Book Store – Frontend

A responsive Book Store web application developed using **React.js**. It provides an interactive user interface for user registration, login, and browsing available books. The frontend communicates with the Spring Boot backend through REST APIs.

## 🚀 Technologies Used

- React.js
- JavaScript (ES6+)
- HTML5
- CSS3
- Axios
- React Router
- React form
- zod
- Bootstrap
- tailwindcss
- Vite

## ✨ Features

### Authentication
- User registration.
- User login.
- JWT-based authentication.
- Store and manage authentication tokens.
- Handle authentication errors.

### Book Management
- Display available books.
- View book information.
- add to cart
- change quantity
- place order or clear cart

### API Integration
- Axios for HTTP requests.
- Centralized API service management.
- Handle API response and errors.
- Display loading indicators.
- Handle HTTP errors such as 400, 401, 403, and 500.

### User Interface
- Responsive design.
- Reusable React components.
- React Router for navigation.
- Form validation.
- Login and registration pages.

## 📁 Project Structure

```text
book-store-frontend/
│
├── public/
├── src/
│   ├── components/
│   ├── pages/
│   ├── services/
│   │   ├── auth-service.js
│   │   └── book-service.js
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
│
├── .env
├── package.json
└── vite.config.js
```

## ⚙️ Installation & Setup

### Prerequisites
- Node.js
- npm
- Backend Spring Boot application running

### 1. Clone the Repository

```bash
git clone YOUR_FRONTEND_REPOSITORY_URL
```

### 2. Navigate to the Project

```bash
cd book-store-frontend
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Configure Environment Variables

Create a `.env` file in the root directory:

```env
VITE_API_BASE_URL=http://localhost:8080/api
```

Access the environment variable in React:

```javascript
const API_URL = import.meta.env.VITE_API_BASE_URL;
```

### 5. Start the Application

```bash
npm run dev
```

Frontend URL:

```text
http://localhost:5173
```

## 🔗 Backend Integration

The frontend communicates with the Spring Boot backend using Axios.

Example:

```javascript
axios.get(`${API_URL}/books`, {
    headers: {
        Authorization: `Bearer ${token}`
    }
});
```

## 🛠️ Available Scripts

| Command | Description |
|---|---|
| `npm install` | Install dependencies |
| `npm run dev` | Start development server |
| `npm run build` | Build production application |
| `npm run preview` | Preview production build |

## 🔮 Future Enhancements

- Shopping cart functionality.

## 👨‍💻 Author

**Siva Krishnan**

Full Stack Developer | React.js | Java | Spring Boot
