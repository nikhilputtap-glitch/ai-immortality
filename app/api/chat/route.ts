import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  const { message } = await request.json();

  if (!process.env.GOOGLE_API_KEY) {
    console.error('GOOGLE_API_KEY is not set');
    return NextResponse.json({ reply: 'Error: API key not configured' }, { status: 500 });
  }

  const response = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${process.env.GOOGLE_API_KEY}`,
    {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        contents: [
          {
            parts: [
              {
                text: message
              }
            ]
          }
        ],
        systemInstruction: {
          parts: [
            {
              text: 'You are a helpful AI assistant. Reply casually and friendly.'
            }
          ]
        }
      })
    }
  );

  if (!response.ok) {
    const errorData = await response.json();
    console.error(`Google API error (${response.status}):`, JSON.stringify(errorData));
    return NextResponse.json({ reply: `Error: ${errorData.error?.message || 'API request failed'}` }, { status: response.status });
  }

  const data = await response.json();
  console.log('Google API response:', JSON.stringify(data));

  const parseGoogleReply = (payload: any): string | undefined => {
    if (!payload) return undefined;
    
    const candidates = payload.candidates?.[0];
    if (candidates?.content?.parts?.[0]?.text) {
      return candidates.content.parts[0].text.trim();
    }

    return undefined;
  };

  const reply = parseGoogleReply(data) || "I couldn't think of a reply!";

  return NextResponse.json({ reply });
}