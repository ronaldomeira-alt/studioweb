import fs from "fs";
import path from "path";
import { SiteContent } from "./types";
import { defaultSiteContent } from "./defaultContent";

// Global in-memory cache for serverless environments (e.g. Vercel)
declare global {
  // eslint-disable-next-line no-var
  var __studioweb_content_cache: SiteContent | undefined;
}

const DATA_DIR = path.join(process.cwd(), "data");
const CONTENT_FILE = path.join(DATA_DIR, "content.json");

/**
 * Get the current site content from in-memory cache, disk JSON or fallback defaults.
 */
export async function getSiteContent(): Promise<SiteContent> {
  // 1. Check in-memory cache first if already loaded/updated
  if (globalThis.__studioweb_content_cache) {
    return globalThis.__studioweb_content_cache;
  }

  // 2. Try loading from file system
  try {
    if (fs.existsSync(CONTENT_FILE)) {
      const fileData = fs.readFileSync(CONTENT_FILE, "utf-8");
      const parsed = JSON.parse(fileData);
      // Merge with defaults in case new fields were added
      const merged: SiteContent = {
        ...defaultSiteContent,
        ...parsed,
        hero: { ...defaultSiteContent.hero, ...(parsed.hero || {}) },
        contact: { ...defaultSiteContent.contact, ...(parsed.contact || {}) },
        adminDemo: { ...defaultSiteContent.adminDemo, ...(parsed.adminDemo || {}) },
      };
      globalThis.__studioweb_content_cache = merged;
      return merged;
    }
  } catch (error) {
    console.warn("Failed to read content.json from disk, using defaults", error);
  }

  // 3. Fallback to default content
  globalThis.__studioweb_content_cache = defaultSiteContent;
  return defaultSiteContent;
}

/**
 * Save site content updates both in-memory and to disk (if writable).
 */
export async function saveSiteContent(newContent: SiteContent): Promise<{ success: boolean; message: string }> {
  try {
    // 1. Update in-memory cache instantly
    globalThis.__studioweb_content_cache = newContent;

    // 2. Try writing to disk
    try {
      if (!fs.existsSync(DATA_DIR)) {
        fs.mkdirSync(DATA_DIR, { recursive: true });
      }
      fs.writeFileSync(CONTENT_FILE, JSON.stringify(newContent, null, 2), "utf-8");
      return { success: true, message: "Conteúdo salvo no disco e em memória com sucesso!" };
    } catch (fsError) {
      console.warn("Filesystem is read-only or inaccessible (e.g. Vercel Serverless). Using in-memory state:", fsError);
      return { success: true, message: "Conteúdo atualizado na sessão em memória com sucesso!" };
    }
  } catch (err: unknown) {
    const errorMsg = err instanceof Error ? err.message : "Erro desconhecido ao salvar conteúdo.";
    return { success: false, message: errorMsg };
  }
}
