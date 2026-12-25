
import express from "express";
import cors from "cors";
import db from "./config/db.js";

const app = express();

app.use(cors());
app.use(express.json());

// Test route
app.get("/", (req, res) => {
    res.send("TaskSphere Backend is Running!");
});

// Test MySQL connection
app.get("/api/test-db", async (req, res) => {
    try {
        const [rows] = await db.query("SELECT 1 AS result");

        res.json({
            message: "Database Connected Successfully!",
            data: rows
        });
    } catch (error) {
        res.status(500).json({
            message: "Database Connection Failed",
            error: error.message
        });
    }
});

// Get all projects
app.get("/api/projects", async (req, res) => {
    try {
        const [projects] = await db.query(
            "SELECT * FROM projects ORDER BY id ASC"
        );

        res.json(projects);
    } catch (error) {
        res.status(500).json({
            message: "Unable to fetch projects",
            error: error.message
        });
    }
});

const PORT = 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
