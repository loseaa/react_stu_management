import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import { Routes, Route, NavLink } from "react-router";
import "./App.css";
import Home from "./components/Home";
import About from "./components/About";
import { Navigate } from "react-router";
import AddOrEdit from "./components/AddOrEdit";

function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      <div className="bg-gray-400 h-[40px] flex items-center justify-evenly text-white">
        <span>学生管理系统</span>
        <NavLink to="/home">首页</NavLink>
        <NavLink to="/about">关于我们</NavLink>
        <NavLink to="/add">添加用户</NavLink>
      </div>
      <Routes>
        <Route path="/" element={<Navigate to="/home" />} />
        <Route path="/home" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/edit/:id" element={<AddOrEdit />} />
        <Route path="/add" element={<AddOrEdit />} />
      </Routes>
    </>
  );
}

export default App;
