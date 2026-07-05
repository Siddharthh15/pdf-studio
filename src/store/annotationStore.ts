import { create } from "zustand";

export interface RectangleAnnotation {
  id: string;
  x: number;
  y: number;
  width: number;
  height: number;
}

interface AnnotationState {
  rectangles: RectangleAnnotation[];
  selectedId: string | null;

  addRectangle: (rect: RectangleAnnotation) => void;

  updateRectangle: (
    id: string,
    x: number,
    y: number
  ) => void;

  selectRectangle: (id: string | null) => void;

  deleteSelected: () => void;
}

export const useAnnotationStore = create<AnnotationState>((set) => ({
  rectangles: [],
  selectedId: null,

  addRectangle: (rect) =>
    set((state) => ({
      rectangles: [...state.rectangles, rect],
    })),

  updateRectangle: (id, x, y) =>
    set((state) => ({
      rectangles: state.rectangles.map((r) =>
        r.id === id ? { ...r, x, y } : r
      ),
    })),

  selectRectangle: (id) =>
    set({
      selectedId: id,
    }),

  deleteSelected: () =>
    set((state) => ({
      rectangles: state.rectangles.filter(
        (r) => r.id !== state.selectedId
      ),
      selectedId: null,
    })),
}));