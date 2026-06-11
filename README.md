# AI-Powered Smart School Safety & Transportation Management System

This is a **production-ready, responsive, role-based frontend application** built using **React.js (Vite)**, Tailwind CSS, Framer Motion, and Leaflet. 

It provides administrators, teachers, parents, and students with specific control panels to manage transit coordinates, classroom entry/exit, safety workflows, and academic records.

---

## 🚀 Getting Started

### Prerequisites
Make sure you have Node.js installed on your machine.

### Installation
1. Navigate to the project directory:
   ```bash
   cd school-front
   ```
2. Install dependencies:
   ```bash
   npm install
   ```

### Running Locally
To launch the Vite development server locally:
```bash
npm run dev
```
Open **[http://localhost:5173/](http://localhost:5173/)** in your web browser.

### Production Build
To bundle the assets into minified production files (`dist/`):
```bash
npm run build
```

---

## 📂 Folder Structure

```text
src/
├── components/          # Reusable UI widgets
│   ├── Sidebar.jsx      # Navigation links mapped to roles
│   ├── Navbar.jsx       # Header containing SOS alert button and dark mode toggles
│   ├── WelcomeBanner    # Dynamic greeting messages
│   └── ...
├── context/
│   ├── AppContext.jsx   # Dark mode, drawer toggle states
│   └── AuthContext.jsx  # Role session management and SOS triggers
├── data/
│   └── mockData.js      # Consolidated dataset (students, buses, logs, grades)
├── pages/               # Primary page routes
│   ├── Login.jsx
│   ├── ForgotPassword.jsx
│   ├── ResetPassword.jsx
│   ├── AdminDashboard.jsx
│   ├── StudentManagement.jsx
│   ├── TeacherDashboard.jsx
│   ├── StudentDashboard.jsx
│   ├── ParentDashboard.jsx
│   └── TransportationDashboard.jsx
├── routes/
│   └── AppRoutes.jsx    # React-Router setup
├── services/
│   └── api.js           # LocalStorage query services ensuring data persistence
└── App.jsx              # Protected route validation wrapper
```

---

## 🔑 User Roles (Demo Logins)

You can select any of the following roles directly on the **Sign In** screen. Use any email and password combination to test:

1. **Administrator**:
   - Central KPIs command center.
   - Central SOS active alert monitor & acknowledge button.
   - Comprehensive searchable Student Management CRUD interface.
   - Slide-over student detailed profiles (Personal, Academics, Travel, safety timelines).
2. **Teacher**:
   - Class attendance register (mark Present/Absent/Late).
   - Internal marks and grades entry spreadsheet.
   - Homework assignment constructor and publication logs.
3. **Student**:
   - Semester marks card and exam countdown badges.
   - **AI Study Center**: Calculated Growth Score (82%), Smart Bunk Advisor, and Placement Readiness metrics.
4. **Parent**:
   - Child safety RFID boarding scans log.
   - Parent Insight checklists and weekly reviews.
   - central alerts list.

---

## 🚌 Smart Safety & Transit Simulator

The **Transportation Dashboard** (`/transport`) integrates:
- **Live GPS GIS Tracking**: A functional React-Leaflet map with polyline route mappings, stop points, and live bus telemetry.
- **Workflow Simulator**: Step-through check-ins from RFID/QR scans up to parent check-out safety logs to verify messaging state updates.
- **SOS Panic System**: Triggered from the top navbar, it flashes high-priority warning cards to Administrators in real-time.
