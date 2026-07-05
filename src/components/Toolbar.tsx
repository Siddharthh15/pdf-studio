// import {
//   ZoomIn,
//   ZoomOut,
//   ChevronLeft,
//   ChevronRight,
// } from "lucide-react";

// import { usePdfStore } from "../store/pdfStore";

// export default function Toolbar() {
//   const {
//     currentPage,
//     numPages,
//     nextPage,
//     prevPage,
//     zoomIn,
//     zoomOut,
//     scale,
//   } = usePdfStore();

//   return (
//     <div className="h-14 bg-slate-800 border-b border-slate-700 flex items-center gap-4 px-5">

//       <button onClick={zoomOut}>
//         <ZoomOut />
//       </button>

//       <button onClick={zoomIn}>
//         <ZoomIn />
//       </button>

//       <button onClick={prevPage}>
//         <ChevronLeft />
//       </button>

//       <button onClick={nextPage}>
//         <ChevronRight />
//       </button>

//       <span className="ml-3">
//         {currentPage} / {numPages || 1}
//       </span>

//       <span className="ml-5 text-gray-400">
//         Zoom {(scale * 100).toFixed(0)}%
//       </span>

//     </div>
//   );
// }

import {
  ZoomIn,
  ZoomOut,
  ChevronLeft,
  ChevronRight,
  Square,
  MousePointer2,
  Trash2,
} from "lucide-react";

import { usePdfStore } from "../store/pdfStore";
import { useToolStore } from "../store/toolStore";
import { useAnnotationStore } from "../store/annotationStore";

export default function Toolbar() {
  const {
    currentPage,
    numPages,
    nextPage,
    prevPage,
    zoomIn,
    zoomOut,
    scale,
  } = usePdfStore();

  const { tool, setTool } = useToolStore();
  const { deleteSelected } = useAnnotationStore();

  return (
    <div className="h-14 bg-white border-b border-gray-200 flex items-center justify-between px-6 shadow-sm">

      {/* Annotation Tools */}
      <div className="flex items-center gap-2">

        <button
          title="Select"
          onClick={() => setTool("select")}
          className={`p-2 rounded-xl transition ${
            tool === "select"
              ? "bg-gray-900 text-white"
              : "text-gray-600 hover:bg-gray-100"
          }`}
        >
          <MousePointer2 size={18} />
        </button>

        <button
          title="Rectangle"
          onClick={() => setTool("rectangle")}
          className={`p-2 rounded-xl transition ${
            tool === "rectangle"
              ? "bg-gray-900 text-white"
              : "text-gray-600 hover:bg-gray-100"
          }`}
        >
          <Square size={18} />
        </button>

        <button
          title="Delete"
          onClick={deleteSelected}
          className="p-2 rounded-xl text-red-500 hover:bg-red-50 transition"
        >
          <Trash2 size={18} />
        </button>

      </div>

      {/* Zoom */}
      <div className="flex items-center gap-2">

        <button
          title="Zoom Out"
          onClick={zoomOut}
          className="p-2 rounded-xl text-gray-600 hover:bg-gray-100 transition"
        >
          <ZoomOut size={18} />
        </button>

        <span className="text-sm font-semibold text-gray-700 w-16 text-center">
          {(scale * 100).toFixed(0)}%
        </span>

        <button
          title="Zoom In"
          onClick={zoomIn}
          className="p-2 rounded-xl text-gray-600 hover:bg-gray-100 transition"
        >
          <ZoomIn size={18} />
        </button>

      </div>

      {/* Navigation */}
      <div className="flex items-center gap-2">

        <button
          title="Previous Page"
          onClick={prevPage}
          className="p-2 rounded-xl text-gray-600 hover:bg-gray-100 transition"
        >
          <ChevronLeft size={18} />
        </button>

        <span className="text-sm font-semibold text-gray-700">
          Page {currentPage} / {numPages || 1}
        </span>

        <button
          title="Next Page"
          onClick={nextPage}
          className="p-2 rounded-xl text-gray-600 hover:bg-gray-100 transition"
        >
          <ChevronRight size={18} />
        </button>

      </div>

    </div>
  );
}