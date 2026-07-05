import Header from "./components/Header";
import Sidebar from "./components/Sidebar";
import Toolbar from "./components/Toolbar";
import PdfViewer from "./components/PdfViewer";

function App() {
  return (
    <div className="h-screen flex flex-col bg-[#F3F4F6]">

      <Header />

      <Toolbar />

      <div className="flex flex-1 overflow-hidden">

        <Sidebar />

        <PdfViewer />

      </div>

    </div>
  );
}

export default App;