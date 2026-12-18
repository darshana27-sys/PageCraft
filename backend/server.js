const express = require("express");
const cors = require("cors");
require("dotenv").config();


const portfolioRoutes = require("./routes/portfolioRoutes");
const publicRoutes = require("./routes/publicRoutes");
const {connectDB} = require("./config/db");
const uploadRoutes = require("./routes/uploadRoutes");
const authRoutes = require("./routes/authRoutes");
const authMiddleware = require("./middleware/authMiddleware");

const app = express();

app.use(cors());
app.use(express.json({ limit: "50mb" }));
app.use(express.urlencoded({ extended: true, limit: "50mb" }));

app.get("/", (req, res) => {
    res.send("THIS IS MY NEW SERVER");
});
app.use("/api/portfolios",portfolioRoutes);
app.use("/api/public", publicRoutes);
app.use("/api/uploads", uploadRoutes);
app.use("/api/auth", authRoutes);
app.get("/api-test", (req, res) => {
    res.send("API TEST WORKS");
});


const PORT = process.env.PORT || 5000;


app.get("/api/auth-test", authMiddleware, (req, res) => {
    res.json({
        message: "Authentication works",
        user: req.user
    });
});

async function startServer(){
    try{
        await connectDB();

        app.listen(PORT, ()=>{
            console.log(`Server running on http://localhost:${PORT}`)
        });
    }catch (error){
        console.error("Server startup failed:",error.message);
        process.exit(1);
    }
}
startServer();