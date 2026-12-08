import React, { useState } from "react";
import Navbar from "./layouts/header-footer/Navbar";
import Footer from "./layouts/header-footer/Footer";
import HomePage from "./layouts/homepage/HomePage";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import About from "./layouts/about/About";
import BookDetail from "./layouts/product/BookDetail";
import Register from "./layouts/user/Register";
import ActiveAccount from "./layouts/user/ActiveAccount";
import Login from "./layouts/user/Login";

function App() {
  const [keyword, setKeyword] = useState<string>("");

  return (
    <div>
      <BrowserRouter>
        <Navbar keyword={keyword} setKeyword={setKeyword} />
        <Routes>
          <Route path="/" element={<HomePage keyword={keyword} />} />
          <Route path="/:categoryId" element={<HomePage keyword={keyword} />} />
          <Route path="/about" element={<About />} />
          <Route path="/book/:bookId" element={<BookDetail />} />
          <Route path="/register" element={<Register />} />
          <Route path="/active-account" element={<ActiveAccount />} />
          <Route path="/active-account/:email/:activeCode" element={<ActiveAccount />} />
          <Route path="/activate" element={<ActiveAccount />} />
          <Route path="/login" element={<Login />} />
        </Routes>

        <Footer />
      </BrowserRouter>
    </div>
  );
}

export default App;
