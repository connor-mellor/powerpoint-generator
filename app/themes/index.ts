import { github } from "./github"
import { Theme } from "@/types"

type ThemeOption = {
    name: string,
    value: string
};

export const themeOptions: ThemeOption[] = [
    { name: github.name,  value: "github" }
];

export const themesData: Record<string, Theme> = {
  github,
};