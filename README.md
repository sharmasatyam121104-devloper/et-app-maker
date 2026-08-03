# ET App Maker 🚀

<p align="center">
  <strong>Generate production-ready Express.js + TypeScript backend projects instantly.</strong>
</p>

<p align="center">
  Stop wasting time on repetitive backend setup. Create a clean, scalable API structure in seconds.
</p>

---

# ✨ What is ET App Maker?

ET App Maker is a CLI tool that helps developers create a complete **Express.js + TypeScript backend project** with a production-ready folder structure.

Instead of manually setting up:

* Express
* TypeScript
* MongoDB connection
* Middleware
* Environment files
* Folder structure
* Configuration files

ET App Maker does everything automatically.

---

# 📦 Installation

## Option 1: Run directly with NPX (Recommended)

No installation required.

Copy and run:

```bash
npx et-app-maker
```

---

## Option 2: Install Globally

Install once:

```bash
npm install -g et-app-maker
```

Run anywhere:

```bash
et-app-maker
```

---

# 🚀 Create Your First Backend Project

Run:

```bash
npx et-app-maker
```

The CLI will ask:

```text
? Project name:
```

Example:

```text
my-api
```

Then ET App Maker automatically creates your project.

You will see:

```text
✔ Creating project...
✔ Setting up TypeScript...
✔ Installing dependencies...
✔ Configuring Express...

Project created successfully 🎉
```

---

# ▶️ Start Your Project

Move into your project:

```bash
cd my-api
```

Install dependencies (if not already installed):

```bash
npm install
```

Start development server:

```bash
npm run dev
```

Your backend is ready 🚀

---

# 📁 Generated Project Structure

Your project will look like:

```text
my-api/
│
├── src/
│   │
│   ├── config/
│   │   └── db.config.ts
│   │
│   ├── controllers/
│   │
│   ├── models/
│   │
│   ├── routes/
│   │
│   ├── utils/
│   │
│   └── index.ts
│
├── .env
├── .gitignore
├── package.json
└── tsconfig.json
```

---

# ⚡ Features

✅ Express.js setup
✅ TypeScript configuration
✅ Production-ready folder structure
✅ MongoDB + Mongoose setup
✅ CORS configuration
✅ Morgan HTTP logger
✅ Environment variable setup
✅ Automatic dependency installation
✅ Clean MVC architecture
✅ Ready-to-run development environment

---

# 🛠 What ET App Maker Automatically Does

ET App Maker handles all the boring setup:

✔ Creates project folders
✔ Generates TypeScript configuration
✔ Creates Express server
✔ Adds required dependencies
✔ Configures MongoDB connection
✔ Adds middleware setup
✔ Creates `.env` file
✔ Creates `.gitignore`
✔ Generates package.json

You can directly start building APIs.

---

# 🧑‍💻 Tech Stack

Built with:

* Node.js
* Express.js
* TypeScript
* MongoDB
* Mongoose
* CORS
* Morgan
* Dotenv

---

# 🐛 Troubleshooting

## Command not found?

Try installing globally:

```bash
npm install -g et-app-maker
```

---

## Permission error?

Run terminal as administrator and try again.

---

## Check installation:

```bash
et-app-maker --version
```

---

# 🔮 Upcoming Features

Coming soon:

* JavaScript Express template
* JWT Authentication setup
* Zod validation
* Docker configuration
* PostgreSQL + Prisma template
* Redis integration
* Swagger documentation
* ESLint + Prettier setup
* Git initialization
* Unit testing setup

---

# 🤝 Contributing

Contributions are welcome!

If you have ideas, improvements, or bug fixes:

1. Fork the repository
2. Create a new branch
3. Make your changes
4. Open a Pull Request

---

# 👨‍💻 Author

**Satyam Sharma**

GitHub:

https://github.com/sharmasatyam121104-devloper

---

# 📄 License

MIT License

Feel free to use, modify, and distribute this project.
