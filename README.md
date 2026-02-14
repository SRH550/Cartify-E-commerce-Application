# Cartify - E-Commerce App

Cartify is a modern, full-stack e-commerce application built with the MERN stack (MongoDB, Express, React, Node.js). It features a responsive user interface, a comprehensive admin panel for product management, and a secure backend for data handling.

## Features

- **Public Storefront**: Browse products, view details, select sizes, and manage a shopping cart.
- **Admin Panel**: Secure dashboard to add, remove, and manage products and view orders.
- **User Authentication**: User login and registration system.
- **Responsive Design**: Optimized for both desktop and mobile devices using Tailwind CSS.


## Tech Stack

- **Frontend**: React, Tailwind CSS, Vite
- **Backend**: Node.js, Express.js
- **Database**: MongoDB
- **Image Storage**: Cloudinary (configured in backend)
- **Payment Gateway**: Integration points for Stripe/Razorpay (configurable)

## Folder Structure

- **frontend/**: React application for the public storefront.
- **admin/**: React application for the admin dashboard.
- **backend/**: Express.js server and API routes.

## Setup Instructions

### Prerequisites

- Node.js installed
- MongoDB installed or a MongoDB Atlas connection string

### Backend Setup

1.  Navigate to the backend directory:
    ```bash
    cd backend
    ```
2.  Install dependencies:
    ```bash
    npm install
    ```
3.  Create a `.env` file in the `backend` directory with the following variables:
    ```env
    MONGODB_URI=<your_mongodb_connection_string>
    CLOUDINARY_CLOUD_NAME=<your_cloud_name>
    CLOUDINARY_API_KEY=<your_api_key>
    CLOUDINARY_API_SECRET=<your_api_secret>
    JWT_SECRET=<your_jwt_secret>
    ADMIN_EMAIL=<admin_email>
    ADMIN_PASSWORD=<admin_password>
    ```
4.  Start the server:
    ```bash
    npm run server
    ```

### Frontend Setup

1.  Navigate to the frontend directory:
    ```bash
    cd frontend
    ```
2.  Install dependencies:
    ```bash
    npm install
    ```
3.  Start the development server:
    ```bash
    npm run dev
    ```

### Admin Panel Setup

1.  Navigate to the admin directory:
    ```bash
    cd admin
    ```
2.  Install dependencies:
    ```bash
    npm install
    ```
3.  Start the development server:
    ```bash
    npm run dev
    ```

## Contributing

1.  Fork the repository.
2.  Create your feature branch (`git checkout -b feature/AmazingFeature`).
3.  Commit your changes (`git commit -m 'Add some AmazingFeature'`).
4.  Push to the branch (`git push origin feature/AmazingFeature`).
5.  Open a Pull Request.
