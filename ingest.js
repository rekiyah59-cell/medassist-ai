const fs = require('fs');
const { PdfReader } = require('pdfreader');
const { RecursiveCharacterTextSplitter } = require('@langchain/textsplitters');
const { createClient } = require('@supabase/supabase-js');
require('dotenv').config();

// --- REPLACE THESE WITH YOUR ACTUAL SUPABASE KEYS ---
const supabaseUrl = 'https://iaomeesaaemjntqcnhtz.supabase.co';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imlhb21lZXNhYWVtam50cWNuaHR6Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTUwODc4MzEsImV4cCI6MjExMDY2MzgzMX0.2G_uEqTNQi6k6o5INFuGTcRydIi5eP1twJVll_i3jZg';
// ----------------------------------------------------

const supabase = createClient(supabaseUrl, supabaseKey);
const GEMINI_API_KEY = process.env.GEMINI_API_KEY;

// Helper to extract text from PDF
function extractTextFromPDF(filePath) {
  return new Promise((resolve, reject) => {
    let text = '';
    new PdfReader().parseFileItems(filePath, (err, item) => {
      if (err) reject(err);
      else if (!item) resolve(text); // null item means end of file
      else if (item.text) text += item.text + ' ';
    });
  });
}

async function getEmbedding(text) {
  // Updated model to gemini-embedding-001 and forced 768 dimensions to match your DB
  const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-embedding-001:embedContent?key=${GEMINI_API_KEY}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ 
      model: "models/gemini-embedding-001", 
      content: { parts: [{ text }] },
      outputDimensionality: 768 
    })
  });
  const data = await res.json();
  
  if (!data.embedding) {
    throw new Error("Embedding failed: " + JSON.stringify(data));
  }
  return data.embedding.values;
}

async function ingestDocument(filePath) {
  console.log(`Reading ${filePath}...`);
  
  try {
    const extractedText = await extractTextFromPDF(filePath);
    console.log(`Successfully read PDF. Text length: ${extractedText.length} characters.`);
    
    const splitter = new RecursiveCharacterTextSplitter({
      chunkSize: 1000,
      chunkOverlap: 200,
    });
    
    const chunks = await splitter.createDocuments([extractedText]);
    console.log(`Split into ${chunks.length} chunks. Generating embeddings...`);

    for (let i = 0; i < chunks.length; i++) {
      const text = chunks[i].pageContent;
      
      // Skip empty chunks
      if (!text.trim()) continue;

      const embedding = await getEmbedding(text);
      
      const { error } = await supabase.from('medical_documents').insert({
        content: text,
        embedding: embedding,
        metadata: { source: filePath }
      });

      if (error) console.error("Error saving chunk:", error);
      else console.log(`Saved chunk ${i + 1}/${chunks.length}`);
      
      // Small delay to avoid hitting API rate limits
      await new Promise(r => setTimeout(r, 500)); 
    }
    console.log("✅ Ingestion complete!");
    
  } catch (error) {
    console.error("❌ Error during ingestion:", error);
  }
}

// Run the script
ingestDocument('./medical_guidelines.pdf');