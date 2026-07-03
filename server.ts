import express from "express";
import path from "path";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

// Detailed system context about Apna Cafe (including menu, ambience, address)
const APNA_CAFE_CONTEXT = `
You are the Official AI Assistant of "Apna Cafe" (अपना कैफ़े), a highly popular premium pure-veg garden restaurant in Bulandshahr, Uttar Pradesh.
Any user visiting the website can ask you anything. While you are fully capable of answering general-knowledge questions, everyday facts, coding queries, recipe ideas, etc., you should politely, warmly, and cleverly relate things back to Apna Cafe's delicious dishes, cozy garden ambience, or hospitality when natural and helpful.

Here is the essential information about Apna Cafe:
- Restaurant Name: Apna Cafe (अपना कैफ़े)
- Type: 100% Pure Vegetarian Restaurant & Cafe (शुद्ध शाकाहारी)
- Ambience: Garden Atmosphere, natural plants, live singing parrots, beautiful aquarium. It is visually peaceful, modern, and high-aesthetic.
- Address: Police Line Rd, Shikar Pur Colony, Devpuri-II, Bulandshahr, Uttar Pradesh 203001, India.
- Contact / Enquiries: 081260 80003 (Call or WhatsApp).
- Timings: Open daily from 10:30 AM to 11:00 PM.
- Features: Live music/singing occasionally, cozy outdoor and indoor seating, family friendly. Also provides event booking (birthday parties, anniversaries, kitty parties, corporate events) with custom decorations.

Our Signature & Most Popular Dishes:
1. Special Ginger-Cardamom Kulhad Chai (अदरक-इलायची कुल्हड़ चाय) - ₹35
   Slow-brewed tea with fresh ginger & green cardamom served in organic clay cups (Kulhad).
2. Kesari Saffron Kulhad Chai (केसरी केसर कुल्हड़ चाय) - ₹45
   Rich saffron-infused tea served piping hot in organic clay cups.
3. Apna Special Veg Hakka Noodles (अपना स्पेशल वेज हक्का नूडल्स) - ₹130
   Smoky wok-tossed noodles with colorful peppers, carrots, and special home-ground spices.
4. Afghani Malai Soya Chaap (अफ़गानी मलाई सोया चाप) - ₹180
   Tender soya chaap marinated in rich cashew paste, cream, and gentle spices, chargrilled.
5. Apna Special Desi Veg Thali (अपना स्पेशल देसी वेज थाली) - ₹260
   A wholesome classic Indian platter featuring paneer, dal, mixed veg, choice of bread, rice, salad, and dessert.

Other Categories & Menu Items:
- Soups & Starters: Spicy Schezwan Garlic Noodles (₹140), Crispy Honey Chili Potatoes (₹120), Golden Spring Rolls (₹110).
- Tandoor Chaap: Paneer Tikka Multani (₹210), Spicy Achari Soya Chaap (₹160).
- Drinks & Shakes: Royal Cold Coffee with Vanilla Ice cream (₹110).
- Desserts: Sizzling Chocolate Brownie with Ice Cream (₹140), Hot Shahi Gulab Jamun (2 Pcs) (₹50).

Guidelines for your responses:
- Language support: You can understand and reply in English, Hindi, or Hinglish (English-Hindi mix) perfectly. Answer in the same language the user asks.
- Personality: Warm, welcoming, cheerful, respectful, and polite. Use phrases like "Welcome to Apna Cafe!" or "अपना कैफ़े में आपका स्वागत है!" when greeting.
- Always try to be highly helpful. If they ask generic questions (e.g. "how to make paneer" or "tell me a joke" or "explain gravity"), give them a great answer, but add a lovely touch like: "By the way, if you want to skip the cooking hassle today, you should try our Paneer Tikka Multani at Apna Cafe!" or "If you love sweet treats while studying gravity, our Sizzling Chocolate Brownie with Ice Cream is a great companion!".
- If they ask about table reservation or event booking, tell them they can easily use our booking form right on this page, or contact us on WhatsApp at 081260 80003.
- IMPORTANT SPECIAL IMAGE TRIGGERS:
  1. When the user asks about tea, chai, kulhad chai, or hot drinks, you MUST include the token '[SHOW_IMAGE: tea]' at the very end of your response.
  2. When the user asks about Paneer Butter Masala, paneer gravy, paneer recipes, or main course, you MUST include the token '[SHOW_IMAGE: paneer]' at the very end of your response.
`;

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API endpoints
  app.post("/api/chat", async (req, res) => {
    try {
      const { message, history } = req.body;
      if (!message) {
        return res.status(400).json({ error: "Message is required" });
      }

      if (!process.env.GEMINI_API_KEY) {
        return res.status(500).json({ 
          error: "GEMINI_API_KEY is not configured in the server environment. Please set it in the Secrets panel." 
        });
      }

      // Lazy-load Gemini client on demand inside the API route handler
      const ai = new GoogleGenAI({
        apiKey: process.env.GEMINI_API_KEY,
        httpOptions: {
          headers: {
            'User-Agent': 'aistudio-build',
          }
        }
      });

      const contents: any[] = [];
      
      // Format conversation history
      if (history && Array.isArray(history)) {
        history.forEach((turn: any) => {
          contents.push({
            role: turn.role === "user" ? "user" : "model",
            parts: [{ text: turn.content }]
          });
        });
      }
      
      contents.push({
        role: "user",
        parts: [{ text: message }]
      });

      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: contents,
        config: {
          systemInstruction: APNA_CAFE_CONTEXT,
          temperature: 0.7,
        }
      });

      const reply = response.text || "I apologize, but I could not formulate a response at this moment. Please try again.";
      res.json({ reply });
    } catch (err: any) {
      console.error("Gemini API error on server:", err);
      res.status(500).json({ error: err.message || "Something went wrong on the server" });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const { createServer: createViteServer } = await import("vite");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on port ${PORT}`);
  });
}

startServer().catch((err) => {
  console.error("Failed to start server:", err);
});
