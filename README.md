# ET App Maker

<p align="center">
  <strong>Create production-ready Express.js + TypeScript backend projects in seconds.</strong>
</p>

<p align="center">
  A modern CLI that eliminates repetitive project setup so you can start building your API immediately.
</p>

---

## Features

- Express.js with TypeScript
- Production-ready project structure
- MongoDB (Mongoose) configuration
- CORS configuration
- Morgan HTTP request logger
- Environment variable setup
- Automatic dependency installation
- Clean MVC folder structure
- Ready-to-run development environment

---

## Installation

### Using NPX (Recommended)

```bash
npx et-app-maker
```

### Install Globally

```bash
npm install -g et-app-maker
```

Run the CLI

```bash
et-app-maker
```

---

## Generated Project Structure

```text
project-name/
│
├── src/
│   ├── config/
│   │   └── db.config.ts
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   ├── utils/
│   └── index.ts
│
├── .env
├── .gitignore
├── package.json
└── tsconfig.json
```

---

## What ET App Maker Does

Instead of manually configuring every new backend project, ET App Maker automatically:

- Creates a clean project structure
- Configures TypeScript
- Sets up Express.js
- Configures MongoDB connection
- Adds CORS and Morgan middleware
- Creates environment variables
- Generates package.json
- Generates tsconfig.json
- Installs all required dependencies

This allows developers to start building APIs immediately without spending time on boilerplate setup.

---

## Tech Stack

- Node.js
- Express.js
- TypeScript
- MongoDB
- Mongoose
- Morgan
- CORS
- Dotenv

---

## Example

```bash
npx et-app-maker
```

```
? Project name: my-api
```

Output

```text
✔ Creating project...
✔ Installing dependencies...

Project created successfully!

Next steps:

cd my-api
npm run dev
```

---

## Upcoming Features

- Express + JavaScript template
- JWT Authentication template
- Zod validation
- Docker support
- PostgreSQL + Prisma template
- Redis integration
- Swagger documentation
- ESLint & Prettier configuration
- Git initialization
- Unit testing setup

---

## Contributing

Contributions are welcome.

If you have ideas, improvements, or bug fixes, feel free to open an Issue or submit a Pull Request.

---

## Author

**Satyam Sharma**

GitHub:
https://github.com/sharmasatyam121104-devloper

---

## License

This project is licensed under the MIT License.