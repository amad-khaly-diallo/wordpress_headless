import React from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import PostList from "./components/PostList";
import PostDetail from "./components/PostDetail";
import "./App.css";

function App() {
  return (
    <Router>
      <div className="App">
        <header className="header">
          <h1>📰 Tech & Dev Blog</h1>
          <nav>
            <Link to="/">Accueil</Link>
          </nav>
        </header>

        <main>
          <Routes>
            <Route path="/" element={<PostList />} />
            <Route path="/post/:id" element={<PostDetail />} />
          </Routes>
        </main>

        <footer className="footer">
          <p> &copy; {new Date().getFullYear()} - Développé par <strong>Code&Peace</strong></p>
        </footer>
      </div>
    </Router>
  );
}

export default App;