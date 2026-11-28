import { BrowserRouter, Route, Routes } from "react-router-dom";
import Home from "./pages/Home";
import Game from "./pages/Game";

function App() {
  return (
    <BrowserRouter>
      <div className="flex min-h-screen flex-col bg-[#0b0c0e]">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/jogo/:themeId" element={<Game />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
