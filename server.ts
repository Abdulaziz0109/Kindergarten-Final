import express from "express";
import { createServer as createViteServer } from "vite";
import path from "path";
import { fileURLToPath } from "url";
import { Telegraf } from "telegraf";
import dotenv from "dotenv";

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Telegram Bot Setup
  const botToken = process.env.TELEGRAM_BOT_TOKEN;
  if (botToken) {
    const bot = new Telegraf(botToken);

    bot.start((ctx) => ctx.reply("SmartDMTT tizimiga xush kelibsiz! Bot orqali MTT faoliyatini kuzatishingiz mumkin."));
    bot.help((ctx) => ctx.reply("Buyruqlar:\n/start - Botni boshlash\n/stats - Qisqacha statistika"));
    
    bot.command('stats', (ctx) => {
      ctx.reply("Hozircha tizimda 1,248 nafar bola va 24 ta to'garak mavjud.");
    });

    bot.launch().then(() => {
      console.log("Telegram bot started successfully");
    }).catch((err) => {
      console.error("Failed to start Telegram bot:", err);
    });

    // Enable graceful stop
    process.once('SIGINT', () => bot.stop('SIGINT'));
    process.once('SIGTERM', () => bot.stop('SIGTERM'));
  } else {
    console.warn("TELEGRAM_BOT_TOKEN not found in environment variables. Bot is disabled.");
  }

  // API routes
  app.get("/api/health", (req, res) => {
    res.json({ status: "ok", message: "SmartDMTT API is running" });
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
