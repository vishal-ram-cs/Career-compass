# Career Compass 🚀

**Career Compass** is a comprehensive career and placement preparation platform built specifically to empower students from **Tier 2 and Tier 3 colleges**. The platform bridges the gap by providing structured domain roadmaps, free learning resources, and direct networking opportunities with seniors and alumni to help students secure job referrals and guidance.

## 🌟 Key Features

- **Alumni Networking & Referrals**: Connect directly with seniors and alumni to get industry insights, ask questions about what to study in your domain, and request job referrals.
- **Curated Domain Roadmaps**: Step-by-step learning paths for new students across various tech domains, complete with direct links to high-quality, **free courses**.
- **Communication Skills Training**: AI-powered mock interviews with real-time speech analytics (speaking pace, clarity, filler words) to master your behavioral rounds.
- **AI Resume Analyzer**: Deep scan your resume against 500+ top tech company job descriptions to check for ATS compatibility and actionable fixes.
- **AI Placement Dashboard**: Predictive hiring analytics and company-specific preparation tracks.
- **Secure Authentication**: Robust JWT-based authentication system with Email OTP verification.

## 🛠️ Tech Stack

### Frontend
- **Framework**: React.js with Vite
- **Styling**: Tailwind CSS & Vanilla CSS (Glassmorphism & dark-mode UI)
- **Animations**: Framer Motion
- **Icons**: Lucide React

### Backend
- **Framework**: Spring Boot (Java 17)
- **Database**: MySQL with Spring Data JPA / Hibernate
- **Security**: Spring Security & JWT (JSON Web Tokens)
- **Email Services**: JavaMailSender for OTP verification
- **Build Tool**: Maven

---

## 🚀 Getting Started

Follow these instructions to set up the project locally for development and testing.

### Prerequisites
- Node.js & npm (for the frontend)
- Java 17 (for the backend)
- MySQL Server
- Maven

### 1. Clone the Repository

```bash
git clone https://github.com/vishal-ram-cs/Career-compass.git
cd Career-compass
```

### 2. Backend Setup

1. Navigate to the backend directory:
   ```bash
   cd campus-connect-backend
   ```
2. Create a MySQL database named `campus_connect` (or the application will auto-create it if permissions allow).
3. Create a `.env` file in the `campus-connect-backend` root folder using the provided template:
   ```properties
   DB_USERNAME=root
   DB_PASSWORD=your_mysql_password
   JWT_SECRET=your_super_secret_jwt_key_that_is_long_enough
   MAIL_USERNAME=your_email@gmail.com
   MAIL_PASSWORD=your_email_app_password
   ```
   *(Note: You can use `.env.example` as a reference).*
4. Run the Spring Boot application:
   ```bash
   mvn spring-boot:run
   ```
   The backend will start running on `http://localhost:8080`.

### 3. Frontend Setup

1. Open a new terminal and navigate to the frontend directory:
   ```bash
   cd campus-connect-frontend
   ```
2. Install the dependencies:
   ```bash
   npm install
   ```
3. Start the Vite development server:
   ```bash
   npm run dev
   ```
   The frontend will start running, typically on `http://localhost:5173`.

---

## 🔒 Security Notes
- Environment variables (like database passwords and JWT secrets) are loaded dynamically and are ignored by Git via `.gitignore`. 
- **Never** commit your local `.env` file.

## 🤝 Contributing
Contributions are welcome! Feel free to fork this repository, make your changes, and submit a pull request.
