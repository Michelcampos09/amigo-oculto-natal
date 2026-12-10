import { BrowserRouter, Routes, Route } from "react-router-dom";
import Admin from "./components/Admin";
import AmigoOculto from "./components/AmigoOculto";
function App() {
  return (
    <div>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<AmigoOculto />} />
          <Route path="/admin" element={<Admin isAdmin={true} />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
