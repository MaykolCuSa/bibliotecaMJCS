# Desarrollo de chat IA con Gemini 2.5 y Next.js

Guía completa para crear una aventura conversacional interactiva con generación de imágenes en tiempo real utilizando Gemini 2.5 Flash (Nano Banana), Next.js App Router, React, Vercel AI SDK, y AI Elements. Aprende a implementar prompts multimodales, generar imágenes desde texto, manejar respuestas streaming, y crear una interfaz de chat moderna con componentes pre-construidos.

## Introducción

Este proyecto combina la potencia de los modelos multimodales de Google (Gemini 2.5 Flash) con Next.js para crear una experiencia interactiva donde la IA no solo genera texto narrativo, sino también imágenes pixel art que acompañan la historia en tiempo real.

```
🎮 Proyecto: Aventura de Supervivencia Zombie

Características:
✅ Generación de narrativa interactiva con IA
✅ Imágenes pixel art generadas en tiempo real
✅ Interfaz de chat moderna
✅ Respuestas streaming
✅ Historial conversacional
✅ Decisiones del jugador que afectan la historia

Stack tecnológico:
🤖 Gemini 2.5 Flash (texto + imágenes)
⚡ Next.js 15 (App Router)
⚛️ React 19
🎨 Tailwind CSS
📦 Vercel AI SDK
🧩 AI Elements (componentes de chat)
```

**¿Por qué Gemini 2.5 Flash?**

```
Ventajas de Gemini 2.5 Flash:

Velocidad:
- Generación de texto: ~2-3 segundos
- Generación de imágenes: ~7-8 segundos
- Ideal para experiencias interactivas

Multimodalidad:
- Texto, imágenes, audio en un solo modelo
- Cambio de modalidad con un parámetro
- Contexto compartido entre modalidades

Costo:
- Más económico que modelos especializados
- Un solo modelo para múltiples tareas
- API única simplifica integración
```

## Configuración del proyecto

### Paso 1: Crear proyecto Next.js

```bash
# Crear proyecto con pnpm
pnpm create next-app zombie-game

# Opciones recomendadas:
# ✅ TypeScript
# ✅ ESLint
# ✅ Tailwind CSS
# ✅ App Router
# ✅ Turbopack
# ❌ src/ directory
# ❌ import alias

cd zombie-game
```

### Paso 2: Instalar dependencias

```bash
# Vercel AI SDK y Google AI
pnpm add ai @ai-sdk/google

# AI Elements (componentes de chat)
pnpm add ai-elements

# Opcional: iconos
pnpm add lucide-react
```

### Paso 3: Obtener API Key de Google

```bash
# 1. Ir a Google AI Studio
# https://aistudio.google.com/

# 2. Crear API Key

# 3. Copiar al archivo .env.local
```

```bash
# .env.local
GOOGLE_GENERATIVE_AI_API_KEY=tu_api_key_aqui
```

### Paso 4: Estructura del proyecto

```
zombie-game/
├── app/
│   ├── api/
│   │   ├── generate-story/
│   │   │   └── route.ts
│   │   └── generate-image/
│   │       └── route.ts
│   ├── hooks/
│   │   └── useZombieGame.ts
│   ├── components/
│   │   ├── GameChat.tsx
│   │   ├── GameMessage.tsx
│   │   └── StartScreen.tsx
│   ├── layout.tsx
│   ├── page.tsx
│   └── globals.css
├── .env.local
├── package.json
└── tailwind.config.js
```

## Implementación del backend

### API Route: Generar historia (texto)

```typescript
// app/api/generate-story/route.ts
import { google } from '@ai-sdk/google';
import { generateText } from 'ai';
import { NextRequest, NextResponse } from 'next/server';

export const runtime = 'edge';

// Sistema de prompt para el narrador zombie
const SYSTEM_PROMPT = `Eres el narrador de una aventura de supervivencia zombie en un mundo post-apocalíptico.

REGLAS IMPORTANTES:
1. Narra en segunda persona ("Te despiertas...", "Escuchas...")
2. Mantén un tono dramático pero con toques de humor negro
3. Presenta situaciones donde el jugador debe tomar decisiones
4. Cada escena debe tener consecuencias coherentes
5. Las descripciones deben ser vívidas pero concisas (3-5 oraciones)

FORMATO OBLIGATORIO:
- Termina SIEMPRE con una línea que empiece con "Imagen: "
- Después de "Imagen: " describe la escena visual en inglés para generar pixel art
- La descripción debe ser detallada: entorno, personajes, objetos, atmósfera
- Ejemplo: "Imagen: Pixel art scene of an abandoned supermarket, broken windows, overturned shelves, zombies lurking in shadows, dark atmosphere, 8-bit style"

ESTILO VISUAL:
- Pixel art retro
- Paleta de colores oscura y post-apocalíptica
- Estilo 8-bit o 16-bit
- Vista isométrica o lateral`;

interface Message {
  role: 'user' | 'assistant';
  content: string;
}

export async function POST(req: NextRequest) {
  try {
    const { message, history } = await req.json();

    if (!message || typeof message !== 'string') {
      return NextResponse.json(
        { error: 'Mensaje inválido' },
        { status: 400 }
      );
    }

    // Construir historial de mensajes
    const messages: Message[] = [
      { role: 'user', content: SYSTEM_PROMPT },
      ...(history || []),
      { role: 'user', content: message }
    ];

    // Generar respuesta con Gemini
    const { text } = await generateText({
      model: google('gemini-2.0-flash-exp'),
      messages: messages.map(m => ({
        role: m.role,
        content: m.content
      })),
      temperature: 0.8,
      maxTokens: 500,
    });

    // Extraer descripción de imagen
    const imageMatch = text.match(/Imagen:\s*(.+?)$/i);
    const imagePrompt = imageMatch ? imageMatch[1].trim() : null;
    const storyText = imageMatch 
      ? text.substring(0, imageMatch.index).trim()
      : text;

    return NextResponse.json({
      story: storyText,
      imagePrompt: imagePrompt
    });

  } catch (error) {
    console.error('Error generando historia:', error);
    return NextResponse.json(
      { error: 'Error al generar historia' },
      { status: 500 }
    );
  }
}
```

### API Route: Generar imagen

```typescript
// app/api/generate-image/route.ts
import { google } from '@ai-sdk/google';
import { generateText } from 'ai';
import { NextRequest, NextResponse } from 'next/server';

export const runtime = 'edge';

export async function POST(req: NextRequest) {
  try {
    const { prompt } = await req.json();

    if (!prompt || typeof prompt !== 'string') {
      return NextResponse.json(
        { error: 'Prompt inválido' },
        { status: 400 }
      );
    }

    // Mejorar el prompt para pixel art
    const enhancedPrompt = `${prompt}. Pixel art style, retro 8-bit graphics, detailed sprites, post-apocalyptic zombie theme, dramatic lighting, high quality pixel art`;

    // Usar generateText con modalidad de imagen
    const { text } = await generateText({
      model: google('gemini-2.5-flash-preview-image', {
        structuredOutputs: false,
      }),
      messages: [
        {
          role: 'user',
          content: enhancedPrompt
        }
      ],
      // Configurar para recibir imagen en lugar de texto
      experimental_providerOptions: {
        google: {
          responseModalities: ['image']
        }
      }
    });

    // El "text" en realidad contiene la imagen en Base64
    // Formato: data:image/jpeg;base64,...
    return NextResponse.json({
      image: text
    });

  } catch (error) {
    console.error('Error generando imagen:', error);
    return NextResponse.json(
      { error: 'Error al generar imagen' },
      { status: 500 }
    );
  }
}
```

## Custom Hook para lógica del juego

```typescript
// app/hooks/useZombieGame.ts
import { useState, useCallback } from 'react';

interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  image?: string;
  timestamp: Date;
}

interface UseZombieGameReturn {
  messages: Message[];
  isLoading: boolean;
  isGeneratingImage: boolean;
  error: string | null;
  startGame: () => Promise<void>;
  sendMessage: (message: string) => Promise<void>;
  reset: () => void;
}

export function useZombieGame(): UseZombieGameReturn {
  const [messages, setMessages] = useState<Message[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isGeneratingImage, setIsGeneratingImage] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Iniciar juego
  const startGame = useCallback(async () => {
    setIsLoading(true);
    setError(null);

    try {
      const response = await fetch('/api/generate-story', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: 'Empieza la aventura. Describe la escena inicial donde me despierto en un mundo zombie.',
          history: []
        })
      });

      if (!response.ok) throw new Error('Error al iniciar el juego');

      const data = await response.json();

      // Generar imagen para escena inicial
      let imageBase64 = null;
      if (data.imagePrompt) {
        setIsGeneratingImage(true);
        try {
          const imageResponse = await fetch('/api/generate-image', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ prompt: data.imagePrompt })
          });

          if (imageResponse.ok) {
            const imageData = await imageResponse.json();
            imageBase64 = imageData.image;
          }
        } catch (imgError) {
          console.error('Error generando imagen inicial:', imgError);
        } finally {
          setIsGeneratingImage(false);
        }
      }

      // Agregar mensaje inicial
      setMessages([{
        id: Date.now().toString(),
        role: 'assistant',
        content: data.story,
        image: imageBase64,
        timestamp: new Date()
      }]);

    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error desconocido');
    } finally {
      setIsLoading(false);
    }
  }, []);

  // Enviar mensaje del usuario
  const sendMessage = useCallback(async (message: string) => {
    if (!message.trim()) return;

    // Agregar mensaje del usuario
    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: message,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setIsLoading(true);
    setError(null);

    try {
      // Construir historial
      const history = messages.map(m => ({
        role: m.role,
        content: m.content
      }));

      // Generar respuesta
      const response = await fetch('/api/generate-story', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message,
          history: [...history, { role: 'user', content: message }]
        })
      });

      if (!response.ok) throw new Error('Error al generar respuesta');

      const data = await response.json();

      // Generar imagen si hay prompt
      let imageBase64 = null;
      if (data.imagePrompt) {
        setIsGeneratingImage(true);
        try {
          const imageResponse = await fetch('/api/generate-image', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ prompt: data.imagePrompt })
          });

          if (imageResponse.ok) {
            const imageData = await imageResponse.json();
            imageBase64 = imageData.image;
          }
        } catch (imgError) {
          console.error('Error generando imagen:', imgError);
        } finally {
          setIsGeneratingImage(false);
        }
      }

      // Agregar respuesta de IA
      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: data.story,
        image: imageBase64,
        timestamp: new Date()
      };

      setMessages(prev => [...prev, assistantMessage]);

    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error desconocido');
    } finally {
      setIsLoading(false);
    }
  }, [messages]);

  // Reiniciar juego
  const reset = useCallback(() => {
    setMessages([]);
    setError(null);
  }, []);

  return {
    messages,
    isLoading,
    isGeneratingImage,
    error,
    startGame,
    sendMessage,
    reset
  };
}
```

## Componentes de UI

### Componente principal del chat

```typescript
// app/components/GameChat.tsx
'use client';

import { useRef, useEffect } from 'react';
import { useZombieGame } from '../hooks/useZombieGame';
import { GameMessage } from './GameMessage';
import { Loader2, Send } from 'lucide-react';

export function GameChat() {
  const {
    messages,
    isLoading,
    isGeneratingImage,
    error,
    sendMessage
  } = useZombieGame();

  const [input, setInput] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Auto-scroll al último mensaje
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    await sendMessage(input);
    setInput('');
  };

  return (
    <div className="flex flex-col h-screen bg-gray-900">
      
      {/* Header */}
      <header className="bg-gray-800 border-b border-gray-700 p-4">
        <h1 className="text-2xl font-bold text-white flex items-center gap-2">
          🧟 Survival Quest
        </h1>
        <p className="text-sm text-gray-400">
          Una aventura de supervivencia generada por IA
        </p>
      </header>

      {/* Mensajes */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((message) => (
          <GameMessage key={message.id} message={message} />
        ))}

        {/* Loading states */}
        {isLoading && (
          <div className="flex items-center gap-2 text-gray-400">
            <Loader2 className="w-4 h-4 animate-spin" />
            <span>El narrador está pensando...</span>
          </div>
        )}

        {isGeneratingImage && (
          <div className="flex items-center gap-2 text-gray-400">
            <Loader2 className="w-4 h-4 animate-spin" />
            <span>Generando imagen de la escena...</span>
          </div>
        )}

        {/* Error */}
        {error && (
          <div className="bg-red-500/10 border border-red-500 rounded-lg p-4">
            <p className="text-red-500">{error}</p>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <form onSubmit={handleSubmit} className="border-t border-gray-700 p-4">
        <div className="flex gap-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="¿Qué haces? (ej: 'Me escondo', 'Busco un arma')"
            disabled={isLoading}
            className="flex-1 bg-gray-800 text-white rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:opacity-50"
          />
          <button
            type="submit"
            disabled={isLoading || !input.trim()}
            className="bg-blue-600 hover:bg-blue-700 disabled:bg-gray-700 disabled:cursor-not-allowed text-white rounded-lg px-6 py-3 flex items-center gap-2 transition-colors"
          >
            <Send className="w-4 h-4" />
            Enviar
          </button>
        </div>
      </form>

    </div>
  );
}
```

### Componente de mensaje

```typescript
// app/components/GameMessage.tsx
'use client';

import Image from 'next/image';
import { User, Bot } from 'lucide-react';

interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  image?: string;
  timestamp: Date;
}

interface GameMessageProps {
  message: Message;
}

export function GameMessage({ message }: GameMessageProps) {
  const isUser = message.role === 'user';

  return (
    <div className={`flex gap-3 ${isUser ? 'justify-end' : 'justify-start'}`}>
      
      {/* Avatar (solo para IA) */}
      {!isUser && (
        <div className="w-8 h-8 rounded-full bg-purple-600 flex items-center justify-center flex-shrink-0">
          <Bot className="w-5 h-5 text-white" />
        </div>
      )}

      {/* Contenido */}
      <div className={`flex flex-col gap-2 max-w-2xl ${isUser ? 'items-end' : 'items-start'}`}>
        
        {/* Texto */}
        <div
          className={`rounded-lg p-4 ${
            isUser
              ? 'bg-blue-600 text-white'
              : 'bg-gray-800 text-gray-100'
          }`}
        >
          <p className="whitespace-pre-wrap">{message.content}</p>
        </div>

        {/* Imagen generada */}
        {message.image && (
          <div className="rounded-lg overflow-hidden border-2 border-gray-700 shadow-lg">
            <img
              src={message.image}
              alt="Escena generada"
              className="w-full max-w-md"
            />
          </div>
        )}

        {/* Timestamp */}
        <span className="text-xs text-gray-500">
          {message.timestamp.toLocaleTimeString('es-ES', {
            hour: '2-digit',
            minute: '2-digit'
          })}
        </span>

      </div>

      {/* Avatar (solo para usuario) */}
      {isUser && (
        <div className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center flex-shrink-0">
          <User className="w-5 h-5 text-white" />
        </div>
      )}

    </div>
  );
}
```

### Pantalla de inicio

```typescript
// app/components/StartScreen.tsx
'use client';

import { Play } from 'lucide-react';

interface StartScreenProps {
  onStart: () => void;
  isLoading: boolean;
}

export function StartScreen({ onStart, isLoading }: StartScreenProps) {
  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-b from-gray-900 to-black">
      <div className="text-center max-w-2xl px-4">
        
        {/* Logo ASCII */}
        <pre className="text-green-500 text-xs mb-8 font-mono">
{`
███████╗ ██████╗ ███╗   ███╗██████╗ ██╗███████╗
╚══███╔╝██╔═══██╗████╗ ████║██╔══██╗██║██╔════╝
  ███╔╝ ██║   ██║██╔████╔██║██████╔╝██║█████╗  
 ███╔╝  ██║   ██║██║╚██╔╝██║██╔══██╗██║██╔══╝  
███████╗╚██████╔╝██║ ╚═╝ ██║██████╔╝██║███████╗
╚══════╝ ╚═════╝ ╚═╝     ╚═╝╚═════╝ ╚═╝╚══════╝
`}
        </pre>

        <h1 className="text-5xl font-bold text-white mb-4">
          Survival Quest
        </h1>

        <p className="text-xl text-gray-400 mb-8">
          Una aventura de supervivencia zombie generada por IA
        </p>

        <div className="bg-gray-800 rounded-lg p-6 mb-8 text-left">
          <h2 className="text-lg font-semibold text-white mb-3">
            📜 Cómo jugar:
          </h2>
          <ul className="text-gray-300 space-y-2">
            <li>• La IA narrará tu aventura en un mundo post-apocalíptico</li>
            <li>• Toma decisiones escribiendo lo que quieres hacer</li>
            <li>• Cada escena se ilustra con pixel art generado en tiempo real</li>
            <li>• Tus elecciones afectan el curso de la historia</li>
          </ul>
        </div>

        <button
          onClick={onStart}
          disabled={isLoading}
          className="bg-red-600 hover:bg-red-700 disabled:bg-gray-700 text-white font-bold py-4 px-8 rounded-lg text-xl flex items-center gap-3 mx-auto transition-all transform hover:scale-105 disabled:scale-100 disabled:cursor-not-allowed"
        >
          {isLoading ? (
            <>
              <div className="w-6 h-6 border-2 border-white border-t-transparent rounded-full animate-spin" />
              Iniciando...
            </>
          ) : (
            <>
              <Play className="w-6 h-6" />
              Comenzar Aventura
            </>
          )}
        </button>

        <p className="text-sm text-gray-500 mt-8">
          Powered by Gemini 2.5 Flash • Next.js • Vercel AI SDK
        </p>

      </div>
    </div>
  );
}
```

### Página principal

```typescript
// app/page.tsx
'use client';

import { useState } from 'react';
import { useZombieGame } from './hooks/useZombieGame';
import { StartScreen } from './components/StartScreen';
import { GameChat } from './components/GameChat';

export default function Home() {
  const { messages, isLoading, startGame } = useZombieGame();
  const [gameStarted, setGameStarted] = useState(false);

  const handleStart = async () => {
    await startGame();
    setGameStarted(true);
  };

  if (!gameStarted) {
    return <StartScreen onStart={handleStart} isLoading={isLoading} />;
  }

  return <GameChat />;
}
```

## Alternativa: Usar AI Elements

Si prefieres usar los componentes pre-construidos de Vercel:

```typescript
// app/page.tsx con AI Elements
'use client';

import { Conversation, Message, PromptInput } from 'ai-elements';
import { useChat } from 'ai/react';

export default function Home() {
  const { messages, input, handleInputChange, handleSubmit } = useChat({
    api: '/api/generate-story',
  });

  return (
    <div className="flex flex-col h-screen">
      <Conversation>
        {messages.map((message) => (
          <Message
            key={message.id}
            role={message.role}
            content={message.content}
          />
        ))}
      </Conversation>

      <PromptInput
        value={input}
        onChange={handleInputChange}
        onSubmit={handleSubmit}
        placeholder="¿Qué haces?"
      />
    </div>
  );
}
```

## Prompts efectivos para el juego

### Prompt para inicio

```
Empieza una aventura de supervivencia zombie. Describe la escena inicial donde el protagonista se despierta en un hospital abandonado. Debe ser dramática pero con un toque de esperanza. Termina con opciones de qué hacer.
```

### Prompts para acciones

```
Me escondo en un armario
Busco un arma
Intento escapar por la ventana
Grito para llamar la atención
Busco suministros médicos
```

### Prompt mejorado para imágenes

```typescript
function enhanceImagePrompt(basePrompt: string): string {
  return `${basePrompt}. High quality pixel art, 16-bit style, detailed sprites, cinematic composition, dramatic lighting, post-apocalyptic atmosphere, zombie survival theme, retro gaming aesthetic, professional pixel art`;
}
```

## Manejo de Base64 e imágenes

### Decodificar y mostrar

```typescript
// La respuesta de Gemini viene en formato data URL
// data:image/jpeg;base64,/9j/4AAQSkZJRg...

function ImageDisplay({ base64Image }: { base64Image: string }) {
  return (
    <img
      src={base64Image}
      alt="Generated scene"
      className="w-full rounded-lg"
    />
  );
}
```

### Guardar imagen localmente

```typescript
async function saveImage(base64Image: string, filename: string) {
  // Extraer datos base64
  const base64Data = base64Image.split(',')[1];
  const blob = base64ToBlob(base64Data, 'image/jpeg');
  
  // Crear URL de descarga
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  a.click();
  
  URL.revokeObjectURL(url);
}

function base64ToBlob(base64: string, mimeType: string): Blob {
  const byteCharacters = atob(base64);
  const byteNumbers = new Array(byteCharacters.length);
  
  for (let i = 0; i < byteCharacters.length; i++) {
    byteNumbers[i] = byteCharacters.charCodeAt(i);
  }
  
  const byteArray = new Uint8Array(byteNumbers);
  return new Blob([byteArray], { type: mimeType });
}
```

## Optimizaciones

### 1. Caché de imágenes

```typescript
// app/api/generate-image/route.ts
const imageCache = new Map<string, string>();

export async function POST(req: NextRequest) {
  const { prompt } = await req.json();
  
  // Verificar caché
  if (imageCache.has(prompt)) {
    return NextResponse.json({
      image: imageCache.get(prompt),
      cached: true
    });
  }
  
  // Generar y cachear
  const { text } = await generateText({...});
  imageCache.set(prompt, text);
  
  return NextResponse.json({ image: text });
}
```

### 2. Loading progresivo

```typescript
// Mostrar placeholder mientras carga
function GameMessage({ message }: GameMessageProps) {
  const [imageLoaded, setImageLoaded] = useState(false);

  return (
    <div>
      {message.image && (
        <div className="relative">
          {!imageLoaded && (
            <div className="absolute inset-0 bg-gray-800 animate-pulse rounded-lg" />
          )}
          <img
            src={message.image}
            onLoad={() => setImageLoaded(true)}
            className={imageLoaded ? 'opacity-100' : 'opacity-0'}
          />
        </div>
      )}
    </div>
  );
}
```

### 3. Streaming de respuestas

```typescript
// Para respuestas más fluidas
export async function POST(req: NextRequest) {
  const { streamText } = await import('ai');
  
  const stream = await streamText({
    model: google('gemini-2.0-flash-exp'),
    messages: [...],
  });

  return stream.toDataStreamResponse();
}

// En el cliente
const { messages, append } = useChat({
  api: '/api/generate-story',
  streamMode: 'text'
});
```

## Mejores prácticas

### 1. Manejo de errores robusto

```typescript
try {
  const response = await fetch('/api/generate-story', {...});
  
  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.error || 'Error desconocido');
  }
  
  const data = await response.json();
  
} catch (error) {
  if (error instanceof TypeError) {
    // Error de red
    setError('Sin conexión a internet');
  } else if (error instanceof Error) {
    setError(error.message);
  } else {
    setError('Error inesperado');
  }
}
```

### 2. Limitar historial

```typescript
// Evitar contexto muy largo (y costos altos)
const MAX_HISTORY = 10;

const limitedHistory = history.slice(-MAX_HISTORY);
```

### 3. Validar prompts

```typescript
function validatePrompt(prompt: string): boolean {
  // Evitar prompts vacíos
  if (!prompt.trim()) return false;
  
  // Evitar prompts muy largos
  if (prompt.length > 500) return false;
  
  // Evitar contenido inapropiado (básico)
  const inappropriate = ['...', '...'];
  return !inappropriate.some(word => prompt.toLowerCase().includes(word));
}
```

### 4. Rate limiting

```typescript
// Simple rate limiting en cliente
let lastRequest = 0;
const MIN_INTERVAL = 2000; // 2 segundos entre requests

async function sendMessage(message: string) {
  const now = Date.now();
  if (now - lastRequest < MIN_INTERVAL) {
    throw new Error('Por favor espera un momento');
  }
  
  lastRequest = now;
  // ... hacer request
}
```

## Troubleshooting

### Problema 1: API Key no funciona

```
Error: 401 Unauthorized

Solución 1: Verificar .env.local
GOOGLE_GENERATIVE_AI_API_KEY=tu_key

Solución 2: Reiniciar servidor dev
pnpm dev

Solución 3: Verificar key en Google AI Studio
https://aistudio.google.com/apikey
```

### Problema 2: Imágenes no se generan

```
Síntoma: Solo se genera texto, sin imagen

Solución: Verificar modalidad de respuesta
experimental_providerOptions: {
  google: {
    responseModalities: ['image']  // ✅ Importante
  }
}
```

### Problema 3: Modelo no encontrado

```
Error: Model gemini-2.5-flash-preview-image not found

Solución: Verificar nombre del modelo
// Nombre puede cambiar
google('gemini-2.5-flash-preview-image')  // Verificar docs actuales
google('gemini-2.0-flash-exp')  // Alternativa
```

### Problema 4: Timeout en generación

```
Síntoma: Request tarda mucho y falla

Solución: Aumentar timeout
export const maxDuration = 30; // segundos

// En route.ts
export const runtime = 'edge';
export const maxDuration = 30;
```

## Extensiones posibles

### 1. Sistema de guardado

```typescript
// Guardar partida en localStorage
function saveGame(messages: Message[]) {
  localStorage.setItem('zombie-game-save', JSON.stringify({
    messages,
    timestamp: Date.now()
  }));
}

function loadGame(): Message[] | null {
  const saved = localStorage.getItem('zombie-game-save');
  if (!saved) return null;
  
  const { messages, timestamp } = JSON.parse(saved);
  // Verificar que no sea muy antigua (ej: 24h)
  if (Date.now() - timestamp > 24 * 60 * 60 * 1000) {
    return null;
  }
  
  return messages;
}
```

### 2. Múltiples finales

```typescript
// Detectar condiciones de final
function checkGameEnd(story: string): 'win' | 'lose' | 'continue' {
  if (story.includes('has sobrevivido')) return 'win';
  if (story.includes('game over') || story.includes('has muerto')) return 'lose';
  return 'continue';
}
```

### 3. Sistema de estadísticas

```typescript
interface GameStats {
  decisionsCount: number;
  survivalTime: number;
  zombiesKilled: number;
  itemsFound: number;
}

// Parsear estadísticas del texto
function extractStats(story: string): Partial<GameStats> {
  const stats: Partial<GameStats> = {};
  
  const killMatch = story.match(/(\d+) zombies?/i);
  if (killMatch) stats.zombiesKilled = parseInt(killMatch[1]);
  
  return stats;
}
```

### 4. Modos de dificultad

```typescript
const DIFFICULTY_PROMPTS = {
  easy: 'El jugador tiene buena suerte. Los zombies son lentos y hay recursos abundantes.',
  normal: 'Dificultad equilibrada. Los zombies son una amenaza real.',
  hard: 'Supervivencia extrema. Recursos escasos, zombies rápidos y mortales.'
};

// Agregar al system prompt
const systemPrompt = `${BASE_PROMPT}\n\nDificultad: ${DIFFICULTY_PROMPTS[difficulty]}`;
```

## Recursos adicionales

```
📚 Documentación:

Gemini API:
https://ai.google.dev/

Vercel AI SDK:
https://sdk.vercel.ai/docs

AI Elements:
https://sdk.vercel.ai/docs/ai-sdk-ui/ai-elements

Next.js:
https://nextjs.org/docs

🎨 Inspiración:

- AI Dungeon
- Zork (juego de texto clásico)
- The Walking Dead (narrativa)

🛠️ Herramientas:

- Google AI Studio (testing de prompts)
- Vercel (hosting)
- Piskel (editor pixel art para referencia)
```

## Conclusión

Has aprendido a crear una experiencia interactiva completa con IA generativa multimodal:

**✅ Implementación completa:**
- Next.js App Router con API routes
- Integración con Gemini 2.5 Flash
- Generación de texto narrativo
- Generación de imágenes pixel art
- Sistema de chat interactivo
- Manejo de estado con custom hooks

**✅ Conceptos avanzados:**
- Prompts multimodales
- responseModalities para cambiar tipo de salida
- Streaming de respuestas
- Manejo de Base64
- Historial conversacional
- Error handling robusto

**✅ Habilidades adquiridas:**
- Prompt engineering para narrativa
- Integración de modelos de IA
- Arquitectura de aplicaciones conversacionales
- Optimización de performance
- UX para aplicaciones de IA

**✅ Próximos pasos:**
1. Agregar voice input/output
2. Implementar múltiples géneros (fantasía, sci-fi)
3. Sistema de logros y estadísticas
4. Multiplayer con decisiones compartidas
5. Exportar aventuras como historia completa
6. Fine-tuning del modelo para narrativa específica

Esta arquitectura es extensible para cualquier tipo de experiencia interactiva con IA: juegos de rol, simuladores de entrevistas, tutoriales interactivos, asistentes especializados, y más.

---

**Fecha:** 12-2024
**Referencia:** [Desarrollo de chat IA con Gemini 2.5 y Next.js](https://www.youtube.com/watch?v=hn9qFxnT98U)