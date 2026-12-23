import { create } from "zustand";
import { persist } from "zustand/middleware";

export type AtlasView = "cosmos" | "characters" | "compare" | "realities" | "timeline" | "reading" | "teams" | "artefacts" | "lore" | "glossary" | "mcu" | "links";

interface AtlasState {
  view: AtlasView;
  query: string;
  spoilers: boolean;
  selectedCharacter: string;
  selectedReality: string;
  selectedReadingPath: string;
  explored: string[];
  setView: (view: AtlasView) => void;
  setQuery: (query: string) => void;
  setSpoilers: (spoilers: boolean) => void;
  setSelectedCharacter: (name: string) => void;
  setSelectedReality: (name: string) => void;
  setSelectedReadingPath: (name: string) => void;
  toggleExplored: (name: string) => void;
}

export const useAtlasStore = create<AtlasState>()(persist((set) => ({
  view: "cosmos",
  query: "",
  spoilers: false,
  selectedCharacter: "Living Tribunal",
  selectedReality: "Earth-616",
  selectedReadingPath: "Cosmic",
  explored: [],
  setView: (view) => set({ view }),
  setQuery: (query) => set({ query }),
  setSpoilers: (spoilers) => set({ spoilers }),
  setSelectedCharacter: (selectedCharacter) => set({ selectedCharacter }),
  setSelectedReality: (selectedReality) => set({ selectedReality }),
  setSelectedReadingPath: (selectedReadingPath) => set({ selectedReadingPath }),
  toggleExplored: (name) => set((state) => ({
    explored: state.explored.includes(name) ? state.explored.filter((item) => item !== name) : [...state.explored, name]
  }))
}), { name: "nx" }));
