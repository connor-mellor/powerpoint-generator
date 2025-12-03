"use client";

import { useState } from "react";
import { themeOptions } from "../themes";
import { generateSlides } from "@/lib/generateSlides"
import { generatePPTX } from "@/utils/generatePPTX"
import { useMutation } from "@tanstack/react-query";

import { Theme, Slide } from "@/types"

type GenerateSlidesResponse = {
  slides: Slide[];
  theme: Theme;
};

export default function PptxGenerator() {
  const [text, setText] = useState("");
  const [theme, setTheme] = useState("");

  const mutation = useMutation<GenerateSlidesResponse, Error>({
    mutationFn: () => generateSlides(text, theme),
    onSuccess: async ({slides, theme}) => {
      await generatePPTX(slides, theme);
    },
    onError: (error) => {
      console.error(error);
      alert("Error generating PPTX file.");
    },
  });

  const handleGenerate = async () => {
    if (!theme) {
      alert("Please enter text and select a theme");
      return;
    }
    mutation.mutate();
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 dark:bg-black p-8">
      <div className="w-full max-w-3xl bg-white dark:bg-zinc-900 p-10 rounded-2xl shadow-xl space-y-6">
        <h1 className="text-3xl font-bold text-zinc-900 dark:text-white text-center">
          Microsoft PowerPoint Generator
        </h1>

        <div className="space-y-2">
          <label className="text-sm font-medium text-zinc-700 dark:text-zinc-300">
            Select Theme
          </label>
          <select
            className="w-full p-3 rounded-xl bg-zinc-100 dark:bg-zinc-800 border border-zinc-300 dark:border-zinc-700"
            value={theme}
            onChange={(e) => setTheme(e.target.value)}
          >
            <option value="" disabled>
              Select a theme
            </option>
            {themeOptions.map(({ name, value }) => (
              <option key={value} value={value}>{name}</option>
            ))}
          </select>
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium text-zinc-700 dark:text-zinc-300">
            Paste Your Text
          </label>
          <textarea
            className="w-full min-h-[200px] p-3 rounded-xl bg-zinc-100 dark:bg-zinc-800 border border-zinc-300 dark:border-zinc-700"
            placeholder="Paste text here..."
            value={text}
            onChange={(e) => setText(e.target.value)}
          />
        </div>

        <button
          className="w-full py-4 text-lg font-semibold bg-green-600 hover:bg-green-700 text-white rounded-xl disabled:opacity-50"
          onClick={handleGenerate}
        >
          Generate Powerpoint
        </button>
      </div>
    </div>
  );
}
