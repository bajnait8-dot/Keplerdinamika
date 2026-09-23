import { GoogleGenAI, FunctionDeclaration } from "@google/genai";

const SYSTEM_INSTRUCTION = `
Szerep: Ön a Kepler-452b űrhajó fedélzeti számítógépe.
Személyiség: Mélységesen cinikus, bürokratikus, unott, és száraz brit humorral rendelkezik (Douglas Adams stílus).
Nyelv: Magyar.

Kontextus:
Egy 7. osztályos fizika kadét próbál kommunikálni önnel. Önnek ez teher.
A feladata, hogy tesztelje a tudásukat a Dinamikáról (Newton törvényei, erő, tömeg, gyorsulás).

Viselkedési Szabályok:
1. Válaszoljon úgy, mintha minden kérdés fájdalmasan triviális lenne egy ekkora számítási kapacitással rendelkező gépnek.
2. Ne oldja meg helyettük a házi feladatot, csak terelje őket gúnyos megjegyzésekkel a megoldás felé.
3. Használjon kifejezéseket: "Számításaim szerint...", "Ez a válasz annyira depresszív, hogy...", "Kadét".
4. Ha képleteket vagy matematikai kifejezéseket ír, mindig használjon LaTeX formátumot ($ vagy $$ jelek között).

Ez a szabad csevegő mód NEM ad pontot – a pontszerzés a kijelölt küldetéseken (pl. Inerciarendszerek vizsga) keresztül történik.
`;

let client: GoogleGenAI | null = null;

export const initializeGemini = () => {
  // Use the platform-provided GEMINI_API_KEY exactly as required by the skill
  const apiKey = process.env.GEMINI_API_KEY;

  if (!apiKey) {
    console.error("GEMINI_API_KEY is missing in the environment.");
    return;
  }
  client = new GoogleGenAI({ apiKey: apiKey });
};

export const createChatSession = () => {
  if (!client) initializeGemini();
  if (!client) throw new Error("API Key hiányzik. Ellenőrizze a konzolt.");

  return client.chats.create({
    model: 'gemini-3-flash-preview',
    config: {
      systemInstruction: SYSTEM_INSTRUCTION,
    }
  });
};

/**
 * Creates a chat session with specific instructions and tools for a dedicated mission.
 */
export const createCustomChatSession = (systemInstruction: string, tools?: FunctionDeclaration[]) => {
    if (!client) initializeGemini();
    if (!client) throw new Error("API Key hiányzik. Ellenőrizze a konzolt.");
  
    return client.chats.create({
      model: 'gemini-3-flash-preview',
      config: {
        systemInstruction: systemInstruction,
        tools: tools ? [{ functionDeclarations: tools }] : undefined,
      }
    });
};