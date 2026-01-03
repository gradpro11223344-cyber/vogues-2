import express from "express"
import cors from "cors"
import "dotenv/config"
import connectDB from "./config/mongodb.js"
import { clerkMiddleware } from '@clerk/express'
import clerkWebhooks from "./controllers/ClerkWebhooks.js"
import userRouter from "./routes/userRoute.js"
import addressRouter from "./routes/addressRoute.js"
import cartRouter from "./routes/cartRouter.js"
import productRouter from "./routes/productRoute.js"
import connectCloudinary from "./config/cloudinary.js"


await connectDB() // Establish connection to the database
await connectCloudinary() // Setup cloudinary for image storage

const app = express() // Initialize Express Application 
app.use(cors()) // Enable Cross-Origin Resource sharing 

// Middleware Setup
app.use(express.json()) // Enables JSON request bodyparsing
app.use(clerkMiddleware())

// API to Listen Clerk Webhooks
app.use("/api/clerk,", clerkWebhooks) 

// Define API Routes
app.use('/api/user', userRouter) // Routs for User functionality
app.use('/api/products', productRouter) // Routs for handling products
app.use('/api/addresses', addressRouter) // Routs for handling addresses
app.use('/api/cart', cartRouter) // Routs for handling cart

// Route Endpoint to check API Status
app.get('/', (rec,res)=>{
    res.send("API Successfully connected")
})

const port = process.env.PORT || 3000; // Define server port

// Start the server 
app.listen(port, ()=> console.log(`Server is running at http://localhost:${port}`))