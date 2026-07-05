import { usePdfStore } from "../store/pdfStore";
import { Document, Page, pdfjs } from "react-pdf";
import AnnotationCanvas from "./AnnotationCanvas";

import "react-pdf/dist/Page/AnnotationLayer.css";
import "react-pdf/dist/Page/TextLayer.css";

pdfjs.GlobalWorkerOptions.workerSrc = new URL(
  "pdfjs-dist/build/pdf.worker.min.mjs",
  import.meta.url
).toString();

export default function PdfViewer() {
  const {
    file,
    setFile,
    numPages,
    setNumPages,
    currentPage,
    scale,
  } = usePdfStore();

  return (
    <div className="flex-1 bg-[#ECEFF3] flex flex-col items-center p-5 overflow-auto">
      {<label className="mb-6 px-5 py-3 bg-gray-900 hover:bg-black text-white rounded-xl shadow-sm cursor-pointer transition-all duration-200">
  Upload PDF
  <input
    type="file"
    accept="application/pdf"
    className="hidden"
    onChange={(e) => {
      const selected = e.target.files?.[0];

      if (selected) {
        setFile(URL.createObjectURL(selected));
      }
    }}
  />
</label>
      /* <input
        type="file"
        accept="application/pdf"
        onChange={(e) => {
          const selected = e.target.files?.[0];

          if (selected) {
            setFile(URL.createObjectURL(selected));
          }
        }}
        className="mb-4 text-white"
      /> */}

      {file && (
        <div
          className="relative"
          style={{ width: 600 }}
        >
          <Document
            file={file}
            onLoadSuccess={({ numPages }) => setNumPages(numPages)}
          >
            <Page
              pageNumber={currentPage}
              scale={scale}
            />
          </Document>

          <AnnotationCanvas />
        </div>
      )}

      {file && (
        <p className="text-gray-400 mt-3">
          Total Pages: {numPages}
        </p>
      )}
    </div>
  );
}