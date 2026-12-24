import { Link, Route, Routes } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import ScrollToTop from "./components/ScrollToTop";
import Home from "./pages/Home";
import About from "./pages/About";
import Courses from "./pages/Courses";
import CourseDetail from "./pages/CourseDetail";
import Contact from "./pages/Contact";

function PageFrame({ children }) {
  return (
    <motion.main
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
    >
      {children}
    </motion.main>
  );
}
export default function App() {
  return (
    <>
      <ScrollToTop />
      <Navbar />
      <Routes>
        <Route
          path="/"
          element={
            <PageFrame>
              <Home />
            </PageFrame>
          }
        />
        <Route
          path="/about"
          element={
            <PageFrame>
              <About />
            </PageFrame>
          }
        />
        <Route
          path="/courses"
          element={
            <PageFrame>
              <Courses />
            </PageFrame>
          }
        />
        <Route
          path="/courses/:slug"
          element={
            <PageFrame>
              <CourseDetail />
            </PageFrame>
          }
        />
        <Route
          path="/contact"
          element={
            <PageFrame>
              <Contact />
            </PageFrame>
          }
        />
        <Route
          path="*"
          element={
            <PageFrame>
              <section className="page-hero">
                <div className="container">
                  <h1>Page not found.</h1>
                  <Link className="text-link" to="/">
                    Return home
                  </Link>
                </div>
              </section>
            </PageFrame>
          }
        />
      </Routes>
      <Footer />
    </>
  );
}
