import { BrowserRouter, Route, Routes } from "react-router-dom";
import Register from "./components/RegisterForm";
import Login from "./components/LoginForm";
import Dashboard from "./components/Dashboard";


function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />
        <Route path="/" element={<Dashboard />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
