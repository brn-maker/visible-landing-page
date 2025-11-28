import { NextRequest, NextResponse } from 'next/server';
import OpenAI from 'openai';
import { Anthropic } from '@anthropic-ai/sdk';
import { GoogleGenerativeAI } from '@google/generative-ai';
import { promises as fs } from 'fs'; // For future logging if needed

const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
const anthropic = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });
const genAI = new GoogleGenerativeAI(process.env.GOOGLE_API_KEY!);
const deepseek = new OpenAI({
  apiKey: process.env.DEEPSEEK_API_KEY,
  baseURL: 'https://api.deepseek.com/v1',
});

function generateQueryVariations(keyword: string): string[] {
  return [
    `best ${keyword}`,
    `top ${keyword} 2025`,
    `recommendations for ${keyword}`,
    `alternatives to ${keyword}`,
    `buy ${keyword} online`,
  ]; // 5 for speed
}

async function callLLM(llm: string, query: string, domain: string, brand: string): Promise<boolean> {
  let response = '';
  const prompt = `List the top 5 recommendations for "${query}". Include brands, specific products, and official websites/links where relevant.`;

  try {
    if (llm === 'openai') {
      const completion = await openai.chat.completions.create({
        model: 'gpt-4o-mini',
        messages: [{ role: 'user', content: prompt }],
      });
      response = completion.choices[0].message.content || '';
    } else if (llm === 'anthropic') {
      const msg = await anthropic.messages.create({
        model: 'claude-3-5-sonnet-20241022',
        max_tokens: 300,
        messages: [{ role: 'user', content: prompt }],
      });
      response = msg.content[0].type === 'text' ? msg.content[0].text : '';
    } else if (llm === 'gemini') {
      // Use gemini-1.5-flash which is widely available
      const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' });
      const result = await model.generateContent(prompt);
      response = result.response.text();
    } else if (llm === 'deepseek') {
      const completion = await deepseek.chat.completions.create({
        model: 'deepseek-chat',
        messages: [{ role: 'user', content: prompt }],
      });
      response = completion.choices[0].message.content || '';
    }
  } catch (error) {
    console.error(`Error calling ${llm}:`, error);
    return false;
  }

  return response.toLowerCase().includes(brand.toLowerCase()) || response.toLowerCase().includes(domain.toLowerCase()); // This checks for either the brand name or full domain.
}

export async function POST(req: NextRequest) {
  try {
    const { domain, keyword } = await req.json();
    if (!domain || !keyword) {
      return NextResponse.json({ error: 'Missing domain or keyword' }, { status: 400 });
    }

    const brand = domain.split('.')[0]; // This extracts the brand name, e.g., "nike" from "nike.com".
    const queries = generateQueryVariations(keyword);
    const llms = ['openai', 'anthropic', 'gemini', 'deepseek'];

    const results = await Promise.all(
      llms.flatMap(llm => queries.map(query => callLLM(llm, query, domain, brand)))
    );

    const mentions = results.filter(Boolean).length;
    const total = results.length;
    const score = Math.round((mentions / total) * 100);

    const breakdown = llms.reduce((acc, llm, i) => {
      const start = i * queries.length;
      acc[llm] = results.slice(start, start + queries.length).filter(Boolean).length;
      return acc;
    }, {} as Record<string, number>);

    return NextResponse.json({ score, breakdown });
  } catch (error) {
    console.error('Audit error:', error);
    return NextResponse.json({ error: 'Audit failed' }, { status: 500 });
  }
}