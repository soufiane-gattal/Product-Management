import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { ProductProvider } from "./context/ProductContext";
import { ThemeProvider } from "./components/ThemeProvider";
import ThemeToggle from "./components/ThemeToggle";
import Home from "./pages/Home";
import { Toaster } from "sonner";

export default function App() {
  return (
    <ProductProvider>
      <ThemeProvider>
        <Router>
          <Toaster richColors position="top-right" />
          <div className="fixed top-4 right-4 z-50">
            <ThemeToggle />
          </div>
          <Routes>
            <Route path="/" element={<Home />} />
          </Routes>
        </Router>
      </ThemeProvider>
    </ProductProvider>
  );
}