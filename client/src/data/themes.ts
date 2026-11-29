import type { CSSProperties } from "react";

export type SlideMotif = "rule" | "grid" | "orb" | "blocks" | "dots" | "hairline";

export type SlideTheme = {
  id: string;
  name: string;
  tagline: string;
  bg: string;
  ink: string;
  muted: string;
  accent: string;
  accentInk: string;
  surface: string;
  display: string;
  body: string;
  motif: SlideMotif;
  radius: number;
  dark: boolean;
};

const SANS = '"Bricolage Grotesque", "Inter Tight", system-ui, sans-serif';
const SERIF = '"Instrument Serif", Georgia, serif';
const TEXT = '"Inter Tight", system-ui, sans-serif';
const MONO = '"JetBrains Mono", ui-monospace, monospace';

export const slideThemes: SlideTheme[] = [
  {
    id: "editorial",
    name: "Editorial",
    tagline: "Papier, serif, spokój",
    bg: "#f4efe4",
    ink: "#17150f",
    muted: "#736b59",
    accent: "#c2452c",
    accentInk: "#fff7f1",
    surface: "#e8dfcd",
    display: SERIF,
    body: TEXT,
    motif: "rule",
    radius: 2,
    dark: false,
  },
  {
    id: "midnight",
    name: "Midnight",
    tagline: "Ciemny pokój, ostry akcent",
    bg: "#0b0d12",
    ink: "#f1f3f6",
    muted: "#98a0ac",
    accent: "#d9f65a",
    accentInk: "#0a0b0d",
    surface: "#171a21",
    display: SANS,
    body: TEXT,
    motif: "grid",
    radius: 10,
    dark: true,
  },
  {
    id: "bauhaus",
    name: "Bauhaus",
    tagline: "Kolor, forma, porządek",
    bg: "#efe7d8",
    ink: "#14110c",
    muted: "#6d6555",
    accent: "#1d3fbf",
    accentInk: "#eef2ff",
    surface: "#e2d5bd",
    display: SANS,
    body: TEXT,
    motif: "blocks",
    radius: 0,
    dark: false,
  },
  {
    id: "sage",
    name: "Sage",
    tagline: "Spokojna zieleń, dużo powietrza",
    bg: "#e7ece1",
    ink: "#1b2a20",
    muted: "#5d6f62",
    accent: "#2f6b4f",
    accentInk: "#f1f6ef",
    surface: "#d6dfce",
    display: SERIF,
    body: TEXT,
    motif: "orb",
    radius: 6,
    dark: false,
  },
  {
    id: "neon",
    name: "Ultraviolet",
    tagline: "Nocny fiolet, ciepły akcent",
    bg: "#120c2b",
    ink: "#f0ecff",
    muted: "#a79ed0",
    accent: "#ff7a45",
    accentInk: "#1b0d05",
    surface: "#1d1440",
    display: SANS,
    body: TEXT,
    motif: "dots",
    radius: 14,
    dark: true,
  },
  {
    id: "mono",
    name: "Mono",
    tagline: "Maszyna do pisania, zero ozdób",
    bg: "#fbfbf8",
    ink: "#101010",
    muted: "#6b6b68",
    accent: "#101010",
    accentInk: "#ffffff",
    surface: "#efefec",
    display: MONO,
    body: TEXT,
    motif: "hairline",
    radius: 0,
    dark: false,
  },
];

export function getTheme(id: string): SlideTheme {
  return slideThemes.find((theme) => theme.id === id) ?? slideThemes[0];
}

export function themeVars(theme: SlideTheme): CSSProperties {
  return {
    ["--s-bg" as string]: theme.bg,
    ["--s-ink" as string]: theme.ink,
    ["--s-muted" as string]: theme.muted,
    ["--s-accent" as string]: theme.accent,
    ["--s-accent-ink" as string]: theme.accentInk,
    ["--s-surface" as string]: theme.surface,
    ["--s-display" as string]: theme.display,
    ["--s-body" as string]: theme.body,
    ["--s-radius" as string]: `${theme.radius}px`,
  };
}
