import express from "express";
import dotenv from 'dotenv';
import {PrismaClient} from "@prisma/client";
import router from "./routes/index.js";

dotenv.config();
const app = express();
const prisma = new PrismaClient();

// console.log('prismaa;;;; ', prisma);
app.get('/', (req, res)=> {
    res.send({
        message: 'Home page API called!'
    })
})

app.use(express.json())
app.use(router)

app.get("/users", async (req, res) => {
  const blogs = await prisma.user.findMany({
    // include: { author: true },
  });
  res.json(blogs);
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, ()=>{
    console.log(`Server is running on port: ${PORT}`)
})