export default function Header() {
  return (
    <header className="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-6 shadow-sm">
      <div className="flex items-center gap-3">
        <span className="text-2xl"></span>

        <div>
          <h1 className="text-lg font-semibold text-gray-900">
            PDF Studio
          </h1>

          <p className="text-xs text-gray-500">
            Lightweight PDF Annotation Tool
          </p>
        </div>
      </div>

      <div className="text-sm text-gray-500">
       Fast • Secure • Lightweight
      </div>
    </header>
  );
}