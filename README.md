<!-- Logo -->
<p align="center">
  <a href="https://gym-app-27lq.netlify.app">
    <img src="client\public\logo.png" alt="Cat Gym" height="140" />
  </a>
</p>

<h1 align="center">Cat Gym</h1>

<h4 align="center">
 A gym class booking and membership management platform.
</h4>

<div align="center">
  <a href="https://gym-app-27lq.netlify.app">Live Demo</a> |
  <a href="#-preview">Preview</a> |
  <a href="#-features">Features</a> |
  <a href="#-tech-stack">Tech Stack</a> |
  <a href="#-getting-started">Getting Started</a>
</div>
<br />

<!-- Tech Badges -->
<p align="center">
  <img src="https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB" alt="React" />
  <img src="https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white" alt="Node.js" />
  <img src="https://img.shields.io/badge/PostgreSQL-316192?style=for-the-badge&logo=postgresql&logoColor=white" alt="PostgreSQL" />
  <img src="https://img.shields.io/badge/Prisma-2D3748?style=for-the-badge&logo=prisma&logoColor=white" alt="Prisma" />
  <img src="https://img.shields.io/badge/JWT_Auth-000000?style=for-the-badge&logo=jsonwebtokens&logoColor=white" alt="JWT" />
</p>

---

## 👀 Preview

<p align="center">
  <img src="client\public\screen.gif" alt="App Demo" width="750" />
</p>

---

## ✨ Features

- **Role-Based Authentication:** Secure JWT login and signup with protected admin and member routes across desktop and mobile browsers.
- **Admin Class & Plan Management:** Full CRUD operations allowing admins to create, update, and manage gym classes and membership plans.
- **Prepaid Membership System:** Flexible prepaid gym memberships with tiered validity periods tailored to different training splits.

---

## 🛠️ Tech Stack

| Layer        | Technology                       |
| :----------- | :------------------------------- |
| **Frontend** | React, Vite, Axios, Tailwind CSS |
| **Backend**  | Node.js, Express                 |
| **Database** | PostgreSQL, Prisma ORM           |
| **Hosting**  | Netlify & Render                 |

---

## 🚀 Getting Started

1. **Clone the repository**

   ```bash
   git clone https://github.com/dokbaikwakgitu/gym-app.git
   cd gym-app
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Configure environment variables**
   Create a `.env` file in the root directory:

   ```env
   VITE_API_URL=http://localhost:5000/api/v1
   ```

4. **Run the development server**
   ```bash
   npm run dev
   ```
