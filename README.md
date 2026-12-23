# Hostel Management System

A full-stack web application designed to simplify student hostel enrollment, hostel information browsing, and complaint submission. The application provides a React-based frontend with a Node.js and Express backend connected to MongoDB.

## Features

- **Hostel Information:** Browse boys', girls', and international hostel options.
- **Student Enrollment:** Submit personal, academic, and hostel preference details.
- **Hostel Categories:** Explore AC and non-AC accommodation options.
- **Complaint Management:** Submit complaints and retrieve complaints using an enrollment ID.
- **Payment Integration:** Includes Razorpay order creation and payment signature verification endpoints.
- **Responsive Interface:** React-based user interface with navigation between application pages.
- **Enrollment Data Sharing:** Uses React Context and local storage to share enrollment information across pages.

## Tech Stack

**Frontend**
- React.js
- JavaScript
- HTML5
- CSS3
- Vite
- React Router DOM
- Axios

**Backend**
- Node.js
- Express.js
- MongoDB
- Mongoose
- Nodemailer
- Razorpay

## Project Structure

```text
Hostel-Management-System/
└── Hostels/
    ├── backend/
    │   ├── config/
    │   │   └── db.js
    │   ├── models/
    │   ├── routes/
    │   ├── server.js
    │   └── package.json
    │
    └── frontend/
        ├── public/
        ├── src/
        │   ├── assets/
        │   │   └── pages/
        │   ├── App.jsx
        │   ├── App.css
        │   ├── index.css
        │   └── main.jsx
        └── package.json
```

## Installation and Setup

### Prerequisites

- Node.js and npm
- MongoDB instance
- Razorpay test credentials (for payment integration)

### 1. Clone the Repository

```bash
git clone https://github.com/Tejasri0528/Hostel-Management-System.git
cd Hostel-Management-System/Hostels
```

### 2. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file inside the `backend` directory and configure the required environment variables:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
RAZORPAY_KEY_ID=your_razorpay_key_id
RAZORPAY_KEY_SECRET=your_razorpay_key_secret
```

Configure the email credentials required by the email notification functionality using environment variables after updating the email transporter to read them from the environment.

Start the backend:

```bash
npm run dev
```

### 3. Frontend Setup

Open another terminal:

```bash
cd Hostels/frontend
npm install
npm run dev
```

Open the local URL displayed by Vite in your browser.

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/hostel/enroll` | Submit hostel enrollment |
| POST | `/api/complaints/submit` | Submit a complaint |
| GET | `/api/complaints/:enrollmentId` | Retrieve complaints for an enrollment |
| POST | `/api/payment/validate-enrollment` | Validate enrollment details |
| POST | `/api/payment/create-order` | Create a Razorpay payment order |
| POST | `/api/payment/verify` | Verify payment signature |

## Future Improvements

- Implement user authentication and role-based access.
- Improve enrollment validation using database records.
- Persist verified payment details and update enrollment status.
- Add secure access controls for student complaint records.
- Improve error handling and input validation.
- Move all sensitive credentials to environment variables.

## Author

**Gaddam Teja Sri**

- GitHub: [Tejasri0528](https://github.com/Tejasri0528)
- LinkedIn: [Gaddam Teja Sri](https://www.linkedin.com/in/teja-sri-gaddam-20a03b273/)
