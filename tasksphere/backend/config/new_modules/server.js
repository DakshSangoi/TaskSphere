require ("dotenv").config();
const express = require("express");
const cors = require("cors");
const db = require("./config/db");

const app = express();
app.use(cors());
app.use(express.json);

app.get("/",(req,res)) => {
    res.send("TaskSphere Backend is Running!");
}

// test
app.get("/test.db",async(req,res) => {
    try{
        const[result]= await db.query("select 1");
        res.json({
      message: "MySQL Connected Successfully!",
      result: result,
    });
    }
    catch (error) {
    console.error(error);
    res.status(500).json({
      message: "Database Connection Failed",
    });
  }
});

