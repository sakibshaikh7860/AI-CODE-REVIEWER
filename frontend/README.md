# AI Code Reviewer – Frontend

An AI-powered Code Reviewer frontend built using React, Vite, JavaScript, and Tailwind CSS. This application allows users to paste source code, select a programming language, and get code review results including quality score, complexity analysis, bug detection, and improvement suggestions.

## 🚀 Features

- Paste source code for review.
- Select programming language:
  - Python
  - JavaScript
  - Java
  - C++
- AI Code Review interface.
- Code Quality Score (0–100).
- Code Summary.
- Time and Space Complexity Analysis.
- Potential Bug Detection.
- Code Improvement Suggestions.
- Loading and Error Messages.
- Review History page.
- Responsive and modern dark-themed UI.

## 🛠️ Tech Stack

- React.js
- Vite
- JavaScript
- Tailwind CSS 3.4.17
- React Router DOM
- Axios
- Lucide React Icons

## 📁 Project Structure

```text
frontend/
├── public/
├── src/
│   ├── api/
│   │   └── reviewApi.js
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── CodeInput.jsx
│   │   ├── ScoreCard.jsx
│   │   ├── ComplexityCard.jsx
│   │   ├── BugList.jsx
│   │   └── SuggestionList.jsx
│   ├── pages/
│   │   ├── Home.jsx
│   │   └── History.jsx
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── .env.example
├── Dockerfile
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
└── postcss.config.js
```

## ⚙️ Installation & Setup

### 1. Clone Repository

```bash
git clone this repo utl
```

### 2. Navigate to Frontend Folder

```bash
cd ai-code-reviewer/frontend
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Configure Environment Variables

Create a `.env` file in the frontend directory.

```env
VITE_API_URL=http://localhost:8000
VITE_USE_MOCK=true
```

### 5. Start Development Server

```bash
npm run dev
```

### 6. Open in Browser

```text
http://localhost:5173
```

## 🔗 API Integration

The frontend is designed to communicate with a FastAPI backend.

**API Endpoint:**

```http
POST http://localhost:8000/reviews
```

**Request Body:**

```json
{
  "code": "print('Hello World')",
  "language": "python"
}
```

**Expected Response:**

```json
{
  "score": 75,
  "summary": "Code is readable and simple.",
  "complexity": "Time: O(1), Space: O(1)",
  "bugs": [
    "Potential issue detected"
  ],
  "suggestions": [
    "Add proper error handling."
  ]
}
```

### Mock Data Mode

Currently, the frontend supports dummy review data.

```env
VITE_USE_MOCK=true
```

To connect the actual backend:

```env
VITE_USE_MOCK=false
```

Make sure the FastAPI backend is running and CORS is configured correctly.

## 📜 Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start development server |
| `npm run build` | Build production files |
| `npm run preview` | Preview production build |

## 📌 Input Validation

- Code cannot be empty.
- Maximum code length: 20,000 characters.
- Invalid requests are handled with error messages.
- Backend validation errors (422) are displayed to the user.

## 📝 History

Previous code reviews are stored in browser LocalStorage.

History is currently frontend-only and is not synchronized with the backend.

## 🔮 Future Improvements

- Real AI-powered code review integration.
- GitHub repository integration.
- Backend-powered review history.
- Detailed code analysis.
- Improved bug detection.
- Code optimization recommendations.

## 👨‍💻 Author

Developed as part of the **AI Code Reviewer** project.

## 📄 License

This project is developed for educational and learning purposes.
