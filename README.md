# Team Task Manager

A modern, full-stack task management application built with Django REST Framework and React.js. Features include user authentication, task CRUD operations, filtering, and search functionality.

## 🚀 Features

- **User Authentication**: Secure JWT-based authentication with login and registration
- **Task Management**: Create, read, update, and delete tasks
- **Task Filtering**: Filter tasks by completion status (All, Pending, Completed)
- **Search Functionality**: Search tasks by title
- **Real-time Updates**: Dynamic task status toggling
- **Responsive Design**: Modern UI with TailwindCSS
- **Task Statistics**: Visual dashboard with task completion metrics

## 🛠 Tech Stack

### Backend
- **Python 3.12+**
- **Django 5.2+**
- **Django REST Framework**
- **djangorestframework-simplejwt** (JWT Authentication)
- **django-cors-headers** (CORS handling)
- **SQLite** (Database)

### Frontend
- **React.js 18+**
- **React Router DOM** (Client-side routing)
- **Axios** (API requests)
- **TailwindCSS** (Styling)

## 📁 Project Structure

```
Team Task Manager/
├── backend/                 # Django backend
│   ├── task_manager/       # Main Django project
│   │   ├── settings.py     # Django settings
│   │   ├── urls.py         # URL configuration
│   │   └── ...
│   ├── tasks/              # Tasks Django app
│   │   ├── models.py       # Task model
│   │   ├── views.py        # API views
│   │   ├── serializers.py  # Data serializers
│   │   ├── urls.py         # App URLs
│   │   └── ...
│   ├── requirements.txt    # Python dependencies
│   ├── manage.py           # Django management script
│   └── venv/               # Virtual environment
└── frontend/               # React frontend
    ├── src/
    │   ├── components/     # React components
    │   │   ├── Login.js
    │   │   ├── Register.js
    │   │   ├── Dashboard.js
    │   │   ├── TaskForm.js
    │   │   └── TaskList.js
    │   ├── services/       # API services
    │   │   └── api.js
    │   ├── App.js          # Main app component
    │   └── index.js        # React entry point
    ├── package.json        # Node dependencies
    └── tailwind.config.js  # TailwindCSS config
```

## 🔧 Installation & Setup

### Prerequisites
- Python 3.12 or higher
- Node.js 16 or higher
- npm or yarn

### Backend Setup

1. **Navigate to the backend directory:**
   ```bash
   cd backend
   ```

2. **Create and activate virtual environment:**
   ```bash
   python3 -m venv venv
   source venv/bin/activate  # On Windows: venv\Scripts\activate
   ```

3. **Install Python dependencies:**
   ```bash
   pip install -r requirements.txt
   ```

4. **Run database migrations:**
   ```bash
   python manage.py makemigrations
   python manage.py migrate
   ```

5. **Create a superuser (optional):**
   ```bash
   python manage.py createsuperuser
   ```

6. **Start the Django development server:**
   ```bash
   python manage.py runserver
   ```

The backend API will be available at `http://127.0.0.1:8000/`

### Frontend Setup

1. **Navigate to the frontend directory:**
   ```bash
   cd frontend
   ```

2. **Install Node dependencies:**
   ```bash
   npm install
   ```

3. **Start the React development server:**
   ```bash
   npm start
   ```

The frontend application will be available at `http://localhost:3000/`

## 🎯 Usage

1. **Register or Login**: Create a new account or login with existing credentials
2. **Dashboard**: View your task dashboard with statistics
3. **Add Tasks**: Click "Add Task" to create new tasks
4. **Manage Tasks**: 
   - Click the checkbox to mark tasks as complete/incomplete
   - Click the edit icon to modify task details
   - Click the delete icon to remove tasks
5. **Filter & Search**: Use the filter dropdown and search box to find specific tasks

## 🔌 API Endpoints

### Authentication
- `POST /api/auth/register/` - User registration
- `POST /api/auth/login/` - User login
- `POST /api/token/refresh/` - Refresh JWT token

### Tasks
- `GET /api/tasks/` - List tasks (with search and filter support)
- `POST /api/tasks/` - Create new task
- `GET /api/tasks/{id}/` - Get specific task
- `PUT /api/tasks/{id}/` - Update task
- `PATCH /api/tasks/{id}/` - Partial update task
- `DELETE /api/tasks/{id}/` - Delete task

### Query Parameters
- `search` - Search tasks by title
- `completed` - Filter by completion status (true/false)

## 🔐 Authentication

The application uses JWT (JSON Web Tokens) for authentication:
- Access tokens expire in 60 minutes
- Refresh tokens expire in 1 day
- Automatic token refresh on API requests
- Secure token storage in localStorage

## 🎨 UI/UX Features

- **Modern Design**: Clean, professional interface with TailwindCSS
- **Responsive Layout**: Works on desktop, tablet, and mobile devices
- **Interactive Elements**: Hover effects, loading states, and animations
- **Form Validation**: Client-side and server-side validation
- **Error Handling**: User-friendly error messages
- **Task Statistics**: Visual metrics dashboard

## 🧪 Testing

### Backend Testing
```bash
cd backend
python manage.py test
```

### Frontend Testing
```bash
cd frontend
npm test
```

## 🚀 Deployment

### Backend Deployment
1. Set `DEBUG = False` in settings.py
2. Configure production database
3. Set up static file serving
4. Deploy to your preferred platform (Heroku, DigitalOcean, etc.)

### Frontend Deployment
1. Build the production version:
   ```bash
   npm run build
   ```
2. Deploy the `build` folder to your hosting platform

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🐛 Troubleshooting

### Common Issues

**CORS Errors:**
- Ensure `django-cors-headers` is installed and configured
- Check that frontend URL is in `CORS_ALLOWED_ORIGINS`

**Authentication Issues:**
- Verify JWT tokens are properly stored
- Check token expiration and refresh logic

**API Connection Issues:**
- Ensure backend server is running on port 8000
- Verify API base URL in frontend configuration

## 📧 Contact

For questions or support, please open an issue in the repository.

---

**Happy Task Managing! 🎉** 