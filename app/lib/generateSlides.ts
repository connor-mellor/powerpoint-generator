export async function generateSlides(text: string, theme: string) {
  const res = await fetch("/api/generate-slides", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ text, theme }),
  });

  if (!res.ok) throw new Error("Failed to generate slides");

  return res.json();
}
