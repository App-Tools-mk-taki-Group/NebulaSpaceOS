import type { Express } from "express";
import { createServer, type Server } from "http";
import { WebSocketServer, WebSocket } from "ws";
import { storage } from "./storage";
import { insertChatMessageSchema, insertUserFileSchema, insertUserSettingsSchema } from "@shared/schema";

export async function registerRoutes(app: Express): Promise<Server> {
  const httpServer = createServer(app);
  
  // WebSocket server for real-time chat
  const wss = new WebSocketServer({ server: httpServer, path: '/ws' });
  
  wss.on('connection', (ws) => {
    console.log('Client connected to chat');
    
    ws.on('message', async (data) => {
      try {
        const message = JSON.parse(data.toString());
        
        if (message.type === 'chat_message') {
          const validatedMessage = insertChatMessageSchema.parse(message.data);
          const savedMessage = await storage.createChatMessage(validatedMessage);
          
          // Broadcast to all connected clients
          wss.clients.forEach((client) => {
            if (client.readyState === WebSocket.OPEN) {
              client.send(JSON.stringify({
                type: 'chat_message',
                data: savedMessage
              }));
            }
          });
        }
      } catch (error) {
        console.error('WebSocket message error:', error);
      }
    });
    
    ws.on('close', () => {
      console.log('Client disconnected from chat');
    });
  });

  // Chat API routes
  app.get("/api/chat/messages", async (req, res) => {
    try {
      const messages = await storage.getChatMessages();
      res.json(messages);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch messages" });
    }
  });

  // File management routes
  app.get("/api/files", async (req, res) => {
    try {
      const files = await storage.getUserFiles();
      res.json(files);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch files" });
    }
  });

  app.post("/api/files", async (req, res) => {
    try {
      const validatedFile = insertUserFileSchema.parse(req.body);
      const savedFile = await storage.createUserFile(validatedFile);
      res.json(savedFile);
    } catch (error) {
      res.status(400).json({ error: "Invalid file data" });
    }
  });

  app.delete("/api/files/:id", async (req, res) => {
    try {
      const success = await storage.deleteUserFile(req.params.id);
      if (success) {
        res.json({ message: "File deleted successfully" });
      } else {
        res.status(404).json({ error: "File not found" });
      }
    } catch (error) {
      res.status(500).json({ error: "Failed to delete file" });
    }
  });

  // Settings routes
  app.get("/api/settings/:userId", async (req, res) => {
    try {
      const settings = await storage.getUserSettings(req.params.userId);
      if (settings) {
        res.json(settings);
      } else {
        res.status(404).json({ error: "Settings not found" });
      }
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch settings" });
    }
  });

  app.post("/api/settings", async (req, res) => {
    try {
      const validatedSettings = insertUserSettingsSchema.parse(req.body);
      const savedSettings = await storage.createOrUpdateUserSettings(validatedSettings);
      res.json(savedSettings);
    } catch (error) {
      res.status(400).json({ error: "Invalid settings data" });
    }
  });

  // Translation API (mock for demo - would integrate with real service)
  app.post("/api/translate", async (req, res) => {
    try {
      const { text, from, to } = req.body;
      
      // Simulate translation delay
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Mock translation response
      res.json({
        translatedText: `[${to.toUpperCase()}] ${text}`,
        sourceLanguage: from,
        targetLanguage: to
      });
    } catch (error) {
      res.status(500).json({ error: "Translation failed" });
    }
  });

  return httpServer;
}
