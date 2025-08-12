import { type User, type InsertUser, type ChatMessage, type InsertChatMessage, type UserFile, type InsertUserFile, type UserSettings, type InsertUserSettings } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  getChatMessages(limit?: number): Promise<ChatMessage[]>;
  createChatMessage(message: InsertChatMessage): Promise<ChatMessage>;
  
  getUserFiles(): Promise<UserFile[]>;
  createUserFile(file: InsertUserFile): Promise<UserFile>;
  deleteUserFile(id: string): Promise<boolean>;
  
  getUserSettings(userId: string): Promise<UserSettings | undefined>;
  createOrUpdateUserSettings(settings: InsertUserSettings): Promise<UserSettings>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private chatMessages: Map<string, ChatMessage>;
  private userFiles: Map<string, UserFile>;
  private userSettings: Map<string, UserSettings>;

  constructor() {
    this.users = new Map();
    this.chatMessages = new Map();
    this.userFiles = new Map();
    this.userSettings = new Map();
  }

  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { ...insertUser, id };
    this.users.set(id, user);
    return user;
  }

  async getChatMessages(limit = 50): Promise<ChatMessage[]> {
    const messages = Array.from(this.chatMessages.values())
      .sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime())
      .slice(0, limit)
      .reverse();
    return messages;
  }

  async createChatMessage(insertMessage: InsertChatMessage): Promise<ChatMessage> {
    const id = randomUUID();
    const message: ChatMessage = {
      ...insertMessage,
      id,
      timestamp: new Date(),
    };
    this.chatMessages.set(id, message);
    return message;
  }

  async getUserFiles(): Promise<UserFile[]> {
    return Array.from(this.userFiles.values())
      .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  }

  async createUserFile(insertFile: InsertUserFile): Promise<UserFile> {
    const id = randomUUID();
    const file: UserFile = {
      ...insertFile,
      id,
      createdAt: new Date(),
    };
    this.userFiles.set(id, file);
    return file;
  }

  async deleteUserFile(id: string): Promise<boolean> {
    return this.userFiles.delete(id);
  }

  async getUserSettings(userId: string): Promise<UserSettings | undefined> {
    return Array.from(this.userSettings.values()).find(
      (settings) => settings.userId === userId
    );
  }

  async createOrUpdateUserSettings(insertSettings: InsertUserSettings): Promise<UserSettings> {
    const existingSettings = await this.getUserSettings(insertSettings.userId || "");
    
    if (existingSettings) {
      const updatedSettings: UserSettings = {
        ...existingSettings,
        ...insertSettings,
      };
      this.userSettings.set(existingSettings.id, updatedSettings);
      return updatedSettings;
    } else {
      const id = randomUUID();
      const settings: UserSettings = {
        id,
        userId: insertSettings.userId || null,
        desktopScale: insertSettings.desktopScale || null,
        backgroundAnimation: insertSettings.backgroundAnimation || null,
        systemVolume: insertSettings.systemVolume || null,
        soundEffects: insertSettings.soundEffects || null,
        settings: insertSettings.settings || null,
      };
      this.userSettings.set(id, settings);
      return settings;
    }
  }
}

export const storage = new MemStorage();
