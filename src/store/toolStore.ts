import { create } from "zustand";

export type Tool = "select" | "rectangle";

interface ToolState {
  tool: Tool;
  setTool: (tool: Tool) => void;
}

export const useToolStore = create<ToolState>((set) => ({
  tool: "select",
  setTool: (tool) => set({ tool }),
}));