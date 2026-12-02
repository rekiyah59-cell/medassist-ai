const express = require('express');
const cors = require('cors');
const { createClient } = require('@supabase/supabase-js');
require('dotenv').config();

const app = express();

// Allow requests from any origin (Vercel, localhost, etc.)
app.use(cors());
app.use(express.json());

// --- SUPABASE CONFIGURATION ---
// Use environment variables for deployment, fallback to local strings if needed
const supabaseUrl = process.env.SUPABASE_URL || 'https://iaomeesaaemjntqcnhtz.supabase.co';
const supabaseKey = process.env.SUPABASE_ANON_KEY || 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imlhb21lZXNhYWVtam50cWNuaHR6Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTUwODc4MzEsImV4cCI6MjExMDY2MzgzMX0.2G_uEqTNQi6k6o5INFuGTcRydIi5eP1twJVll_i3jZg';



const supabase = createClient(supabaseUrl, supabaseKey);
const GEMINI_API_KEY = process.env.GEMINI_API_KEY;

// 1. ROOT ROUTE (To test if the server is alive)
app.get('/', (req, res) => {
  res.json({ status: 'ok', message: 'MedAssist RAG backend is running perfectly!' });
});

// 2. TEST ROUTE (To test if the API path works)
app.get('/api/test', (req, res) => {
  res.json({ message: 'The /api/test route is working.' });
});

// 3. THE CHAT ROUTE (Must be POST)
app.post('/api/chat', async (req, res) => {
  console.log("Received a chat request!");
  
  try {
    const { message, history } = req.body;
    const apiKey = process.env.GEMINI_API_KEY;

    if (!apiKey) {
      console.error("Missing GEMINI_API_KEY");
      return res.status(500).json({ error: 'GEMINI_API_KEY not configured on server.' });
    }

    // Step 1: Turn the user's question into an embedding
    const embedRes = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-embedding-001:embedContent?key=${apiKey}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ 
        model: "models/gemini-embedding-001", 
        content: { parts: [{ text: message }] },
        outputDimensionality: 768 
      })
    });
    
    const embedData = await embedRes.json();
    
    if (!embedData.embedding) {
      console.error("Embedding error:", embedData);
      return res.status(500).json({ error: 'Failed to generate embedding for your question.' });
    }
    const queryEmbedding = embedData.embedding.values;

    // Step 2: Search the database for relevant document chunks
    const { data: documents, error } = await supabase.rpc('match_medical_documents', {
      query_embedding: queryEmbedding,
      match_threshold: 0.3,
      match_count: 3 
    });

    if (error) {
      console.error("Supabase search error:", error);
      return res.status(500).json({ error: 'Database search failed.' });
    }

    // Step 3: Build the context string
    let contextText = "No specific medical documents found for this query.";
    if (documents && documents.length > 0) {
      contextText = documents.map(doc => doc.content).join("\n\n---\n\n");
    }

    // Step 4: Construct the system prompt
    const systemPrompt = `You are MediAssist AI, a helpful medical assistant. 
Use the following context from verified medical documents to answer the user's question. 
If the answer is not in the context, use your general knowledge but clearly state that it is general advice.
Always remind the user to consult a real doctor for diagnosis.

CONTEXT:
${contextText}`;

    // Step 5: Build the conversation history
    const contents = [];
    if (history && history.length) {
      history.forEach((msg) => {
        contents.push({
          role: msg.sender === 'user' ? 'user' : 'model',
          parts: [{ text: msg.text }]
        });
      });
    }
    
    // Add the system prompt and the current user question
    contents.push({ role: 'user', parts: [{ text: `${systemPrompt}\n\nUser Question: ${message}` }] });

    // Step 6: Send to Gemini
    const response = await fetch(
      'https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent',
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-goog-api-key': apiKey
        },
        body: JSON.stringify({ contents })
      }
    );

    if (!response.ok) {
      const errText = await response.text();
      console.error('Gemini API error:', errText);
      return res.status(response.status).json({ error: 'Gemini API request failed.' });
    }

    const data = await response.json();
    let reply = data?.candidates?.[0]?.content?.parts?.[0]?.text;

    if (!reply) {
      return res.status(500).json({ error: 'No response from Gemini.' });
    }

    // Remove asterisks
    reply = reply.replace(/\*/g, '');

    console.log("Successfully generated reply.");
    res.json({ reply });
    
  } catch (err) {
    console.error('Server error:', err);
    res.status(500).json({ error: 'Server error. Please try again.' });
  }
});

// CRITICAL: Use process.env.PORT for Railway deployment
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`MedAssist RAG backend running on port ${PORT}`);
});