import { Document, Page } from "react-pdf";
import { usePdfStore } from "../store/pdfStore";

import "react-pdf/dist/Page/AnnotationLayer.css";
import "react-pdf/dist/Page/TextLayer.css";

export default function Sidebar() {
  const {
    file,
    numPages,
    currentPage,
    setCurrentPage,
  } = usePdfStore();

  return (
    <aside className="w-64 bg-white border-r border-gray-200 flex flex-col h-full">

      {/* Sidebar Header */}
      <div className="px-5 py-4 border-b border-gray-200">
        <h2 className="text-lg font-semibold text-gray-900">
          Pages
        </h2>

        <p className="text-xs text-gray-500 mt-1">
          {numPages} {numPages === 1 ? "Page" : "Pages"}
        </p>
      </div>

      {/* Scrollable Thumbnails */}
      {file && (
        <div className="flex-1 overflow-y-auto p-4">
          <Document file={file}>
            <div className="space-y-4">
              {Array.from({ length: numPages }, (_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentPage(index + 1)}
                  className={`w-full rounded-xl border p-3 transition-all duration-200 ${
                    currentPage === index + 1
  ? "border-blue-500 ring-2 ring-blue-100 bg-blue-50 shadow-md"
  : "border-gray-200 bg-white hover:bg-gray-50 hover:shadow-sm"
                  }`}
                >
                  <div className="flex justify-center">
                    <Page
                      pageNumber={index + 1}
                      width={145}
                      renderTextLayer={false}
                      renderAnnotationLayer={false}
                    />
                  </div>

                  <p className="mt-3 text-sm font-medium text-gray-700 text-center">
                    Page {index + 1}
                  </p>
                </button>
              ))}
            </div>
          </Document>
        </div>
      )}
    </aside>
  );
}