# AI-Powered Support Assistant

## 🚀 Tech Stack

Frontend: React.js  
Backend: Node.js (Express)  
Database: SQLite  
LLM: Google Gemini API  

---

## 📦 Setup Steps

### 1️⃣ Clone Project

git clone <repo-url>
cd ai-support-assistant

---

### 2️⃣ Backend Setup

cd backend
npm install

Create .env file:

PORT=5000
GEMINI_API_KEY=your_key

Run backend:

npm run dev

---

### 3️⃣ Frontend Setup

cd frontend
npm install
npm start

---

## 🔌 API Documentation

### POST /api/chat

Request:

{
  "sessionId": "abc123",
  "message": "What is refund policy"
}

Response:

{
  "reply": "Refunds are available within 30 days."
}

---

### GET /api/conversations/:sessionId

Returns all messages for a session.

---

### GET /api/sessions

Returns session list with lastUpdated timestamp.

---

## 🗄️ Database Schema

### sessions table

| column | type |
|---|---|
| id | TEXT |
| created_at | DATETIME |
| updated_at | DATETIME |

---

### messages table

| column | type |
|---|---|
| id | INTEGER (PK) |
| session_id | TEXT |
| role | TEXT |
| content | TEXT |
| created_at | DATETIME |

---

## 🧠 Assumptions

- AI answers only using docs.json
- If answer not found:
  "Sorry, I don’t have information about that."
- Last 5 message pairs used as context
- Conversations persisted in SQLite

---

## 📷 Sample UI Screenshots

(Add screenshots here)
