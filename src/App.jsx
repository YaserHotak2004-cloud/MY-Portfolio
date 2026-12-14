import {
  BrowserRouter as Router,
  Navigate,
  Routes,
  Route,
} from "react-router";

import Layout from "./Components/Layout/Layout.jsx";

import Home from "./Components/Home/Home.jsx";
import About from "./Components/Aboute/About.jsx";
import Contact from "./Components/contact/Contact.jsx";
import Project from "./Components/Project/Project.jsx";
import NotFound from "./Components/NotFound/NotFound.jsx";

export default function App() {
  return (
    <Router>
      <Routes>
        {/* Main Layout */}
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/projects" element={<Project />} />
          <Route path="/contact" element={<Contact />} />

          {/* Legacy URLs kept alive so old links never 404 */}
          <Route path="/About" element={<Navigate to="/about" replace />} />
          <Route path="/Project" element={<Navigate to="/projects" replace />} />
          <Route path="/Projects" element={<Navigate to="/projects" replace />} />
          <Route path="/Contact" element={<Navigate to="/contact" replace />} />

          {/* Anything else gets a real 404 page (no index) */}
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </Router>
  );
}
