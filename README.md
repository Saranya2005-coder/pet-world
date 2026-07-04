# 🐾 Pet World - Full Stack Pet Shop Website

A complete, production-style full stack web application for a pet shop built with **Node.js**, **Express.js**, **MongoDB**, and vanilla **HTML/CSS/JavaScript**.

## 🚀 Features

### Frontend (User)
- **Home** - Hero section, featured pets, products, testimonials, newsletter
- **About** - Company story, team, achievements
- **Pets** - Browse pets with search, filter by category/status
- **Products** - Shop pet products with categories and search
- **Services** - Pet grooming, veterinary, training, boarding, walking
- **Pet Adoption** - Browse and apply for pet adoption
- **Shopping Cart** - Add/remove items, quantity control, checkout
- **User Registration & Login** - JWT authentication
- **User Profile** - Manage account, view orders and adoption requests
- **Contact** - Contact form with message submission
- **Testimonials** - View and submit reviews
- **FAQ** - Expandable frequently asked questions
- **Responsive Design** - Works on mobile, tablet, and desktop

### Admin Panel
- **Admin Login** - Secure admin authentication
- **Dashboard** - Statistics overview, recent orders and adoptions
- **Manage Pets** - CRUD operations for pets (add/edit/delete)
- **Manage Products** - CRUD operations for products
- **Manage Users** - View registered users
- **Manage Orders** - View and update order status
- **Manage Adoption Requests** - Approve/reject adoptions
- **Manage Messages** - View and delete contact messages

### Backend (API)
- **RESTful API** - Full CRUD endpoints
- **MongoDB + Mongoose** - Database models and validation
- **JWT Authentication** - Secure token-based auth
- **bcrypt Password Hashing** - Secure password storage
- **Multer Image Upload** - File upload for images
- **Environment Variables** - `.env` configuration
- **MVC Architecture** - Models, Views, Controllers pattern
- **Error Handling** - Global error middleware

## 📋 Prerequisites

- [Node.js](https://nodejs.org/) (v14 or higher)
- [MongoDB](https://www.mongodb.com/) (local installation or MongoDB Atlas)
- npm (Node Package Manager)

## 🛠️ Installation & Setup

### 1. Clone the Repository
```bash
git clone <repository-url>
cd PetWorld
```

### 2. Install Backend Dependencies
```bash
cd backend
npm install
```

### 3. Configure Environment Variables
Create a `.env` file in the `backend` folder:

```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/petworld
JWT_SECRET=your_jwt_secret_key_here
JWT_EXPIRE=7d
ADMIN_EMAIL=admin@petworld.com
ADMIN_PASSWORD=Admin@123
```

### 4. Start MongoDB
Make sure MongoDB is running locally:
```bash
# On Windows - MongoDB is usually running as a service
# On Mac/Linux
mongod
```

### 5. Seed Demo Data (Optional)
```bash
cd backend
node seed.js
```

### 6. Start the Server
```bash
cd backend
npm start
# Or for development with auto-restart:
npm run dev
```

### 7. Access the Application
- **Website**: http://localhost:5000
- **Admin Panel**: http://localhost:5000/pages/admin/dashboard.html

### 8. Default Admin Credentials
- **Email**: admin@petworld.com
- **Password**: Admin@123

## 📁 Project Structure

```
PetWorld/
├── backend/                    # Backend API
│   ├── config/
│   │   └── db.js              # MongoDB connection
│   ├── controllers/
│   │   ├── adminController.js  # Admin login & dashboard
│   │   ├── authController.js   # Register, login, profile
│   │   ├── petController.js    # Pets CRUD
│   │   ├── productController.js # Products CRUD
│   │   ├── serviceController.js # Services CRUD
│   │   ├── adoptionController.js # Adoption management
│   │   ├── orderController.js  # Order management
│   │   ├── contactController.js # Contact messages
│   │   └── testimonialController.js # Testimonials
│   ├── middleware/
│   │   ├── auth.js            # JWT authentication
│   │   └── upload.js          # Image upload
│   ├── models/
│   │   ├── User.js            # User model
│   │   ├── Pet.js             # Pet model
│   │   ├── Product.js         # Product model
│   │   ├── Service.js         # Service model
│   │   ├── Adoption.js        # Adoption model
│   │   ├── Order.js           # Order model
│   │   ├── Contact.js         # Contact model
│   │   └── Testimonial.js     # Testimonial model
│   ├── routes/
│   │   ├── auth.js            # Auth routes
│   │   ├── admin.js           # Admin routes
│   │   ├── pets.js            # Pet routes
│   │   ├── products.js        # Product routes
│   │   ├── services.js        # Service routes
│   │   ├── adoptions.js       # Adoption routes
│   │   ├── orders.js          # Order routes
│   │   ├── contact.js         # Contact routes
│   │   └── testimonials.js    # Testimonial routes
│   ├── uploads/               # Uploaded images
│   ├── server.js              # Entry point
│   ├── .env                   # Environment variables
│   └── package.json
├── frontend/                   # Frontend Client
│   ├── css/
│   │   └── style.css          # Main stylesheet
│   ├── js/
│   │   ├── main.js            # Core client logic
│   │   ├── auth.js            # Auth functions
│   │   └── admin.js           # Admin functions
│   ├── pages/
│   │   ├── index.html         # Home page
│   │   ├── about.html         # About page
│   │   ├── pets.html          # Pets page
│   │   ├── products.html      # Products page
│   │   ├── services.html      # Services page
│   │   ├── adoption.html      # Adoption page
│   │   ├── cart.html          # Shopping cart
│   │   ├── login.html         # User login
│   │   ├── register.html      # User registration
│   │   ├── profile.html       # User profile
│   │   ├── contact.html       # Contact page
│   │   ├── testimonials.html  # Testimonials page
│   │   ├── faq.html           # FAQ page
│   │   └── admin/
│   │       ├── login.html     # Admin login
│   │       ├── dashboard.html # Admin dashboard
│   │       ├── pets.html      # Manage pets
│   │       ├── products.html  # Manage products
│   │       ├── users.html     # Manage users
│   │       ├── orders.html    # Manage orders
│   │       ├── adoptions.html # Manage adoptions
│   │       └── messages.html  # Manage messages
│   └── images/                # Static images
├── package.json                # Root package.json
└── README.md                   # This file
```

## 🔌 API Endpoints

### Auth
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/register` | Register new user |
| POST | `/api/auth/login` | Login user |
| GET | `/api/auth/profile` | Get user profile (protected) |
| PUT | `/api/auth/profile` | Update profile (protected) |

### Pets
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/pets` | Get all pets |
| GET | `/api/pets/:id` | Get single pet |
| POST | `/api/pets` | Create pet (admin) |
| PUT | `/api/pets/:id` | Update pet (admin) |
| DELETE | `/api/pets/:id` | Delete pet (admin) |

### Products
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/products` | Get all products |
| GET | `/api/products/:id` | Get single product |
| POST | `/api/products` | Create product (admin) |
| PUT | `/api/products/:id` | Update product (admin) |
| DELETE | `/api/products/:id` | Delete product (admin) |

### Orders
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/orders` | Create order (protected) |
| GET | `/api/orders` | Get orders (protected) |
| PUT | `/api/orders/:id` | Update order status (admin) |

### Adoptions
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/adoptions` | Submit adoption request |
| GET | `/api/adoptions` | Get adoptions (protected) |
| PUT | `/api/adoptions/:id` | Update status (admin) |
| DELETE | `/api/adoptions/:id` | Delete request (admin) |

### Admin
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/admin/login` | Admin login |
| GET | `/api/admin/dashboard` | Dashboard stats (admin) |

## 🧪 Testing the Application

1. Start MongoDB and run `cd backend && npm start`
2. Open browser at `http://localhost:5000`
3. Browse the public pages
4. Register a new user account
5. Login as admin at `/pages/admin/login.html` (admin@petworld.com / Admin@123)
6. Add pets and products from admin panel
7. Test the shopping cart and checkout
8. Submit adoption requests and manage them from admin

## 🎯 Key Features for Project Review

- **Clean Architecture**: MVC pattern with separation of concerns
- **RESTful API**: Well-organized endpoints with proper HTTP methods
- **Authentication**: JWT-based auth with protected routes
- **Database**: MongoDB with Mongoose ODM and data validation
- **File Uploads**: Multer for image uploads
- **Responsive Design**: Mobile-first CSS with CSS Grid/Flexbox
- **CRUD Operations**: Complete create, read, update, delete on all entities
- **Form Validation**: Client and server-side validation
- **Error Handling**: Comprehensive error handling middleware
- **Environment Config**: Secure configuration via .env files

## 📝 License

This project is for educational purposes as a final year internship project.

---

<div align="center">
Made with ❤️ for Pet Lovers 🐾
</div>
