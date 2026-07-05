import { create } from "zustand";

interface PdfState {
  file: string | null;
  numPages: number;
  currentPage: number;
  scale: number;

  setFile: (file: string | null) => void;
  setNumPages: (pages: number) => void;
  setCurrentPage: (page: number) => void;

  nextPage: () => void;
  prevPage: () => void;

  zoomIn: () => void;
  zoomOut: () => void;
}

export const usePdfStore = create<PdfState>((set, get) => ({
  file: null,
  numPages: 0,
  currentPage: 1,
  scale: 1,

  setFile: (file) => set({ file }),

  setNumPages: (pages) => set({ numPages: pages }),

  setCurrentPage: (page) =>
    set({
      currentPage: page,
    }),

  nextPage: () => {
    const { currentPage, numPages } = get();

    if (currentPage < numPages) {
      set({
        currentPage: currentPage + 1,
      });
    }
  },

  prevPage: () => {
    const { currentPage } = get();

    if (currentPage > 1) {
      set({
        currentPage: currentPage - 1,
      });
    }
  },

  zoomIn: () =>
    set((state) => ({
      scale: Math.min(state.scale + 0.2, 3),
    })),

  zoomOut: () =>
    set((state) => ({
      scale: Math.max(state.scale - 0.2, 0.5),
    })),
}));