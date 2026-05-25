from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import google.generativeai as genai
from dotenv import load_dotenv
import os

# Load environment variables
load_dotenv()

# Configure Gemini API
genai.configure(
    api_key=os.getenv("GEMINI_API_KEY")
)

# Load Gemini model
model = genai.GenerativeModel(
    "gemini-2.5-flash"
)

# Create FastAPI app
app = FastAPI()

# Enable CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # React frontend URL
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
# Request body model
class ChatRequest(BaseModel):
    message: str

# API Route
@app.post("/chat")
def chat(req: ChatRequest):

    try:
        # Send message to Gemini
        prompt = f"""
You are a professional AI assistant.

Answer in this format:

## Explanation
(simple explanation)

## Example
(example if needed)

## Key Points
- point 1
- point 2
- point 3

User Question:
{req.message}
"""
        
        response = model.generate_content(prompt)

        return {
            "reply": response.text
        }

    except Exception as e:
        return {
            "error": str(e)
        }