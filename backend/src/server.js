import express from "express";
import dotenv from "dotenv";
import cors from "cors";

import notesRoutes from "./routes/notesRoutes.js";
import { connectDB } from "./config/db.js";
import rateLimiter from "./middleware/rateLimiter.js";

dotenv.config(); 

const app = express();
const PORT = process.env.PORT || 5001;

// middleware
app.use(cors({
    origin: "http://localhost:5173"
    })
);
app.use(express.json()); // parse json bodies: req.body
app.use(rateLimiter);

// custom middleware
// app.use((req, res, next) => {
//     console.log(`Request method is ${req.method} & request URL is ${req.url}`);
//     next();
// });

app.use("/api/notes", notesRoutes);

connectDB().then(() => {
    app.listen(PORT, () => {
        console.log("Server started on PORT:", PORT);
    });
});