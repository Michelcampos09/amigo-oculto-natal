import { BrowserRouter, Routes, Route } from "react-router-dom";
import AmigoOculto from "./components/AmigoOculto";
function App() {
  return (
    <div>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<AmigoOculto />} />
          <Route path="/admin" element={<AmigoOculto isAdmin={true} />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
