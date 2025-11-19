import { GoogleGenAI, Type } from "@google/genai";
import { UserData, AiResponse } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const responseSchema = {
  type: Type.OBJECT,
  properties: {
    highSensitivity: {
      type: Type.OBJECT,
      properties: {
        general: { type: Type.INTEGER },
        redDot: { type: Type.INTEGER },
        scope2x: { type: Type.INTEGER },
        scope4x: { type: Type.INTEGER },
        sniper: { type: Type.INTEGER },
        freeLook: { type: Type.INTEGER },
      },
      required: ["general", "redDot", "scope2x", "scope4x", "sniper", "freeLook"]
    },
    lowSensitivity: {
      type: Type.OBJECT,
      properties: {
        general: { type: Type.INTEGER },
        redDot: { type: Type.INTEGER },
        scope2x: { type: Type.INTEGER },
        scope4x: { type: Type.INTEGER },
        sniper: { type: Type.INTEGER },
        freeLook: { type: Type.INTEGER },
      },
      required: ["general", "redDot", "scope2x", "scope4x", "sniper", "freeLook"]
    },
    highButtonSize: { type: Type.INTEGER, description: "Recommended fire button size for high sensitivity (10-100)" },
    lowButtonSize: { type: Type.INTEGER, description: "Recommended fire button size for low sensitivity (10-100)" },
    analysis: { type: Type.STRING, description: "A short, hype-filled analysis of why these settings work for headshots." },
    tips: { 
      type: Type.ARRAY, 
      items: { type: Type.STRING },
      description: "List of 4-5 pro tips for movement, aiming, button usage, and strategies to hit headshots with these settings."
    }
  },
  required: ["highSensitivity", "lowSensitivity", "highButtonSize", "lowButtonSize", "analysis", "tips"]
};

export const generateSensitivity = async (userData: UserData): Promise<AiResponse> => {
  const prompt = `
    Actúa como un entrenador profesional de Free Fire (Pro Player) experto en configuraciones para dar 'todo rojo' (headshots).
    Analiza los siguientes datos del jugador y genera dos perfiles completos.
    
    DATOS DEL JUGADOR:
    - Dispositivo Tipo: ${userData.deviceType}
    - Marca y Modelo: ${userData.deviceModel}
    - Versión Android/OS: ${userData.androidVersion}
    - Nivel de Lag: ${userData.lagLevel}
    - RAM: ${userData.ram} GB
    - FPS: ${userData.fps}
    - Versión Juego: ${userData.gameVersion}
    - Posición Botón Disparo: X=${userData.buttonPosition?.x}%, Y=${userData.buttonPosition?.y}% (Coordenadas pantalla)
    - Estilo Movimiento: ${userData.movementStyle}
    - Modo de Mira: ${userData.aimMode}
    - Le gusta pegar rojos: ${userData.likesRedNumbers ? 'Sí' : 'No'}
    - Sabe levantar mira: ${userData.knowsAimLift ? 'Sí' : 'No'}
    - Usa Protector de Pantalla: ${userData.hasScreenProtector ? 'Sí (considerar menor sensibilidad táctil)' : 'No'}
    - Usa Dediles o Talco: ${userData.usesFingerSleeves ? 'Sí (considerar SUPERFICIE RESBALADIZA/MENOS FRICCIÓN)' : 'No (Piel directa)'}
    - Tamaño de Dedos: ${userData.fingerSize}

    TAREAS:
    1. Genera una SENSIBILIDAD ALTA (Rápida/Insana) y un TAMAÑO DE BOTÓN ESPECÍFICO para ella.
    2. Genera una SENSIBILIDAD BAJA (Precisa/Estable) y un TAMAÑO DE BOTÓN ESPECÍFICO para ella.
    3. Proporciona 5 consejos clave (Tips) sobre cómo levantar la mira, moverse y usar estas configuraciones.

    REGLAS CRÍTICAS (ACTUALIZACIÓN 2024/2025):
    - **LA SENSIBILIDAD AHORA LLEGA HASTA 200**. 
    - Para sensibilidades ALTAS, usa rangos entre 150 y 200 si el dispositivo lo requiere.
    - Para sensibilidades BAJAS, usa rangos entre 80 y 140.
    - NO modifiques DPI en la respuesta (todo debe ser sensibilidad interna del juego 0-200).
    - El tamaño del botón debe considerar el tamaño de los dedos y la posición marcada.
    - Si usa "Dediles" o "Talco", la pantalla desliza más rápido. Quizás necesites bajar un poco la sensibilidad general para mantener control, o aumentarla si busca velocidad extrema.
    - Si usa protector de pantalla, ajusta la sensibilidad general un poco más alta para compensar.
    - La respuesta debe ser JSON estricto.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: responseSchema,
        temperature: 0.7, 
      }
    });

    const text = response.text;
    if (!text) throw new Error("No content generated");
    
    return JSON.parse(text) as AiResponse;
  } catch (error) {
    console.error("Error generating sensitivity:", error);
    // Fallback data adapted for new 0-200 range
    return {
      highSensitivity: { general: 195, redDot: 185, scope2x: 190, scope4x: 175, sniper: 90, freeLook: 120 },
      lowSensitivity: { general: 110, redDot: 95, scope2x: 100, scope4x: 90, sniper: 50, freeLook: 70 },
      highButtonSize: 42,
      lowButtonSize: 55,
      analysis: "Error al conectar con la IA. Se cargaron configuraciones estándar actualizadas (escala 200) para tu dispositivo.",
      tips: [
        "Con la nueva actualización a 200, empieza probando la general en 150.",
        "Mantén la mira siempre a la altura del pecho antes de disparar.",
        "Haz el movimiento de 'J' en el botón de disparo para levantar la mira suavemente.",
        "No dispares caminando, detente un milisegundo para ganar precisión.",
        "Si usas la sensibilidad alta, haz movimientos cortos y explosivos."
      ]
    };
  }
};