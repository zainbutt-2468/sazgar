# Full-Stack React + Node.js (TypeScript) Project

Dual-folder architecture with separate **Frontend** and **Backend**.

```
otply/
├── frontend/             # React 19 + TypeScript + Vite
│   ├── src/
│   │   ├── App.tsx       # Live status & API testing dashboard
│   │   ├── App.css       # Modern responsive glassmorphism styles
│   │   └── main.tsx
│   ├── package.json
│   └── tsconfig.json
│
├── backend/              # Node.js + Express + TypeScript
│   ├── src/
│   │   └── index.ts      # Express REST API (CORS enabled)
│   ├── package.json
│   └── tsconfig.json
│
└── package.json          # Root scripts
```

---

## 🚀 Running the Servers

Both servers are currently running:
- **Frontend**: [http://localhost:5173](http://localhost:5173)
- **Backend**: [http://localhost:5000](http://localhost:5000)

### Manual Commands:

#### 1. Frontend
```bash
cd frontend
npm run dev
```

#### 2. Backend
```bash
cd backend
npm run dev
```

#### 3. Root helper scripts
```bash
npm run dev:frontend
npm run dev:backend
```

---

## 🔌 Available Backend Endpoints
- `GET http://localhost:5000/api/health` - Server health check
- `GET http://localhost:5000/api/message` - Sample JSON response
- `POST http://localhost:5000/api/echo` - Echo payload test
