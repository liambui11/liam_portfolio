import type { FC } from "react";
import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom";
import Nav from "./components/Nav/Nav";
import Sidebar from "./components/Sidebar/Sidebar";
import Home from "./components/Home/Home";
import ProjectDetail from "./components/Projects/ProjectDetail";
import ScrollToTop from "./components/ScrollToTop";

const Layout: FC<{ children: React.ReactNode }> = ({ children }) => {
  const location = useLocation();
  const isProjectDetailPage = location.pathname.startsWith("/project/");

  return (
    <>
      <Nav />
      {!isProjectDetailPage && <Sidebar />}
      <main className={isProjectDetailPage ? "" : "lg:ml-[15%]"}>
        {children}
      </main>
      <footer className={`py-12 border-t border-gray-300 text-center text-gray-500 text-xs ${isProjectDetailPage ? "" : "lg:ml-[25%]"}`}>
        © {new Date().getFullYear()} Bui Kinh Luan. Built with React + GSAP.
      </footer>
    </>
  );
};

const App: FC = () => {
  return (
    <Router>
      <ScrollToTop />
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/project/:id" element={<ProjectDetail />} />
        </Routes>
      </Layout>
    </Router>
  );
};

export default App;
