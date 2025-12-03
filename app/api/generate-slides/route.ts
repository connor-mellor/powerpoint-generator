// import { NextRequest, NextResponse } from "next/server";
// import OpenAI from "openai";
// import test from "@/app/data/test"

// const openai = new OpenAI({
//   apiKey: process.env.OPENAI_API_KEY,
// });

// interface Slide {
//   title: string;
//   content: string;
// }

// export async function POST(req: NextRequest) {
//   try {
//     const { text, theme } = await req.json();

//     let data = test;

//     console.log(text);
//     console.log(theme);
    
//     if (!text) return NextResponse.json({ error: "No text provided" }, { status: 400 });

//     const prompt = `
//         Split the following text into slides. 
//         Each slide should have a "title" and "content". 
//         Return JSON array like [{"title": "...", "content": "..."}, ...]. 
//         Do not include any explanation.

//         Text:
//         ${text}
//     `;

//     const response = await openai.chat.completions.create({
//       model: "gpt-3.5-turbo",
//       messages: [{ role: "user", content: prompt }],
//       temperature: 0.7,
//     });

//     const slidesJson = response.choices[0].message?.content?.trim() ?? "[]";

//     // Parse slides safely
//     let slides: Slide[] = [];
//     try {
//       slides = JSON.parse(slidesJson);
//     } catch (err) {
//       console.error("Failed to parse slides JSON:", err, slidesJson);
//       return NextResponse.json({ error: "Invalid slide format from OpenAI" }, { status: 500 });
//     }

//     return NextResponse.json(slides);
//   } catch (err) {
//     console.error(err);
//     return NextResponse.json({ error: "Failed to generate slides" }, { status: 500 });
//   }
// }


import { NextResponse } from "next/server";
import { themesData } from "@/themes";
import { Theme } from "@/types"

export async function POST(req: Request) {
  try {
    const { theme: themeName } = await req.json(); 

    /* 
      hijack request and send to OpenAI to create & structure data
      uses the text given in textarea on frontend
      this will replace using data/* files
    */ 

    const selectedThemeData = await import(`@/data/${themeName}`);
    const slides = selectedThemeData.default;

    const theme: Theme | undefined = themesData[themeName];
    
    if (!theme) {
      return NextResponse.json(
        { error: `Theme "${themeName}" not found` },
        { status: 400 }
      );
    }

    return NextResponse.json({ slides, theme });
  } catch (err) {
    console.error(err);
    return NextResponse.json(
      { error: "Failed to generate slides" },
      { status: 500 }
    );
  }
}
