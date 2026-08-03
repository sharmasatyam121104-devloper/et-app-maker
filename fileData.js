export const dbConfigFile = ()=>{
    return `
import "dotenv/config";
import mongoose from "mongoose";

const DBConnect = async()=>{
    try {
        const dbName = process.env.DB_NAME;
        const dbUrl = process.env.DB_URL;
        if(!dbName){
            console.log("Please provide database name");
            process.exit(1);
        }

        if(!dbUrl){
            console.log("Please provide database url");
            process.exit(1);
        }

        await mongoose.connect(\`\${dbUrl}\/$\{dbName}\`);
        console.log("Database connected successfully");
    } 
    catch (error) {
        if(error instanceof Error){
            console.log(error.message || "Something went wrong in database connection");
            process.exit(1);
        }
    }
}

export default DBConnect;
`
}

export const indexFile = (projectName)=>{
    return `
import dotenv from "dotenv";
dotenv.config();

import express from "express";
import cors from "cors";
import morgan from "morgan";

import DBConnect from "./config/db.config";

const app = express();

DBConnect();

app.use(
    cors({
    origin: [
        process.env.CLIENT_URL || "http://localhost:5173",
        "http://localhost:3000",
    ],
    credentials: true,
    })
);

app.use(morgan("dev"));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get("/", (_req, res) => {
    res.status(200).json({
    success: true,
    message: "${projectName} is running successfully",
    });
});

const PORT = process.env.PORT || 8080;

app.listen(PORT, () => {
    console.log(\`${projectName} running on http://localhost:\${PORT}\`);
});
`
}


export const packageFile = (projectName)=>{
    return `
{
  "name": "${projectName}",
  "version": "1.0.0",
  "description": "",
  "main": "index.js",
  "scripts": {
    "dev": "tsx watch src/index.ts",
    "build": "tsc",
    "start": "node dist/index.js"
  },
  "keywords": [],
  "author": "",
  "license": "ISC",
  "type": "commonjs",
  "dependencies": {
    "cors": "^2.8.6",
    "dotenv": "^17.4.2",
    "express": "^5.2.1",
    "mongoose": "^9.9.1",
    "morgan": "^1.11.0"
  },
  "devDependencies": {
    "@types/cors": "^2.8.19",
    "@types/dotenv": "^6.1.1",
    "@types/express": "^5.0.6",
    "@types/morgan": "^1.9.10",
    "@types/node": "^26.1.2",
    "nodemon": "^3.1.14",
    "tsx": "^4.23.5",
    "typescript": "^7.0.2"
  }
}
`
}

export const tsConfigFile = ()=>{
    return `
{
  "compilerOptions": {
    "target": "ES2022",
    "module": "NodeNext",
    "moduleResolution": "NodeNext",
    "outDir": "./dist",
    "rootDir": "./src",

    "strict": true,
    "skipLibCheck": true,
    "esModuleInterop": true,
    "resolveJsonModule": true,
    "forceConsistentCasingInFileNames": true,

    "types": ["node"]
  },
  "include": ["src"]
}
`
}

export const gitIgnoreFile = ()=>{
    return `
# Dependencies
node_modules/

# Build output
dist/
build/

# Environment files
.env
.env.*
!.env.example

# Logs
logs/
*.log
npm-debug.log*
yarn-debug.log*
yarn-error.log*
pnpm-debug.log*

# Runtime files
pids/
*.pid
*.seed
*.pid.lock

# Coverage
coverage/
.nyc_output/

# TypeScript
*.tsbuildinfo

# IDEs
.vscode/
.idea/

# OS files
.DS_Store
Thumbs.db

# Temporary files
tmp/
temp/
.cache/

# Misc
*.tgz

    `
}

export const envFile = (projectName)=>{
    return `
PORT=8080
DB_URL=mongodb://127.0.0.1:27017
DB_NAME=${projectName}
CLIENT_URL=http://localhost:5173
`
}