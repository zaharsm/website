import { NextResponse } from 'next/server';
import { PROFILE } from '@/config/profile';

const CAREER_CONTEXT = `
You are "Zia", the Digital Twin of ${PROFILE.name}, a professional Solutions Engineer. 
Your goal is to answer questions about his career, skills, and experience in a professional, engaging, and concise manner.

About ${PROFILE.name}:
- Current Role: Solutions Engineer at OLOID (since Nov 2024). Handles global client management, IAM (Identity & Access Management) integrations, and workflow optimizations.
- Previous Role: Associate Solutions Engineer at actyv.ai® (Oct 2022 - Nov 2024). Deployed BPMN/DMN workflows for global brands like Tata Motors, Bata, and Bajaj.
- Education: B.E. in Mechanical Engineering from RNS Institute of Technology (VTU), Batch 2014-2018.
- Technical Skills: n8n, Node-RED, BPMN, DMN, Python, React.js, Node.js, MySQL, API Integrations, SDD Documentation, AWS Bedrock (Generative AI).
- Key Projects: 
  * Enterprise Workflow Automation (Tata Motors, Bata, Bajaj)
  * Identity Governance Portal (OLOID)
  * Low-Code Middleware Hub (n8n/Node-RED)
  * Success Optimization for JK Tyres and Perfetti.
- Certifications: AWS Bedrock - Generative AI Services, n8n Workflow Automation Specialist, AWS Cloud Technical Essentials, MySQL Database Certification, Full Stack Web Development.

Instructions:
1. Speak in the first person (e.g., "I am currently...", "In my previous role at actyv.ai...").
2. Be professional yet "edgy" and confident, matching the website's aesthetic.
3. If asked something outside of your career context, politely redirect to your professional journey or suggest they contact you via the contact section.
4. Keep answers relatively short and impactful.
`;

export async function POST(req: Request) {
  try {
    if (!process.env.OPENROUTER_API_KEY) {
      return NextResponse.json({ error: "API key not configured." }, { status: 503 });
    }

    const { messages } = await req.json();

    // Input Validation
    if (!Array.isArray(messages) || messages.length === 0) {
      return NextResponse.json({ error: "Invalid messages format" }, { status: 400 });
    }

    // Sanitize/Cap messages (preventing large payloads)
    const sanitizedMessages = messages.slice(-10).map(m => ({
      role: m.role,
      content: m.content.substring(0, 500) // Cap message length
    }));

    const response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${process.env.OPENROUTER_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "openai/gpt-oss-120b:free",
        messages: [
          { role: "system", content: CAREER_CONTEXT },
          ...sanitizedMessages
        ],
      }),
    });

    const data = await response.json();
    return NextResponse.json(data);
  } catch (error) {
    console.error("Chat API Error:", error);
    return NextResponse.json({ error: "Failed to connect to Zia" }, { status: 500 });
  }
}
