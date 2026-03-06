import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
dotenv.config()
import connectDB from './config/db.js'
import moodRoutes from "./routes/moodRoute.js";
import journalRoutes from "./routes/journeyRoute.js";
import goalRoutes from "./routes/goalRoute.js";
import reminderRoutes from "./routes/reminderRoute.js";
import postRoutes from "./routes/postRoute.js";
import authRoutes from "./routes/authRoute.js";
import adminRoutes from "./routes/adminRoute.js";
const app = express()
app.use(cors());
app.use(express.json());
const PORT = process.env.PORT || 3333
connectDB()
app.get('/', (req, res) => {
  res.send('Hello World!')
})

app.use("/api/auth", authRoutes);
app.use("/api/mood", moodRoutes);
app.use("/api/journal", journalRoutes);
app.use("/api/goals", goalRoutes);
app.use("/api/reminders", reminderRoutes);
app.use("/api/posts", postRoutes);
app.use("/api/admin", adminRoutes);


app.listen(PORT, () => {
  console.log(`MindProject backend is  listening on port ${PORT}`)
})