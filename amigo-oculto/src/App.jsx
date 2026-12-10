import { BrowserRouter, Routes, Route } from "react-router-dom";
import AmigoOculto from "./components/AmigoOculto";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<AmigoOculto />} />
        <Route path="/admin" element={<AmigoOculto isAdmin={true} />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
