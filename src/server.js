import express from 'express'
import mongoose from 'mongoose'
import config from "./config/config.js"
import postRoutes from "./routes/post.routes.js"
import errorHandler from "./middlewares/error.middleware.js";

const app = express();

app.use(express.json()); // первый мидлвар (все запросы)

app.use('/forum', postRoutes); // все что идет по инпоинту forum обрабатывается мидлваром postRouter

app.use(errorHandler)
// use это способ вставить функцию мидлвар в конвеер
const connectDB = async () => {
    try {
        await mongoose.connect(config.mongodb.uri, config.mongodb.db)
        console.log('MongoDB connected successfully')
    } catch (error) {
        console.log('MongoDB connection error', error)
    }
}

const startServer = async () => {
    await connectDB()
    app.listen(config.port, () => console.log(`Server started on port ${config.port}. Press Ctrl-C to finish`));
}

startServer()
