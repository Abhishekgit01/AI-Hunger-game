import express from "express";
import cors from "cors";
import { GoogleGenerativeAI } from "@google/generative-ai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;  

app.use(cors());
app.use(express.json());
app.use(express.static('public'));

const genai = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

app.post("/argument", async (req, res) => {
    const {name,personality,topic}=req.body;

    const prompt = ` You are ${name}, a debater with a ${personality} personality. Argue your point on the topic: ${topic}. Make sure to be persuasive and engaging based on your personality.Keep it under 5 sentences.`;

    try{
        const model = genai.getGenerativeModel({model : "gemini-2.5-flash"});
        const result=await model.generateContent(prompt);
        const response = result.response.text();

        res.json({argument: response});
    }
    catch (error){
         console.error(error);
         res.status(500).json({error: "Gemini failed ."});
    }
});

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
