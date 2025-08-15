import { BrowserRouter, Route, Routes } from "react-router-dom";
import Register from "./components/RegisterForm";
import Login from "./components/LoginForm";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
