import { BrowserRouter as Router, Link, Navigate, Routes, Route, useLocation } from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { Header } from "./components/Header";
import { Footer } from "./components/Footer";
import { StudioPage } from "./pages/StudioPage";
import { BlogPage } from "./pages/BlogPage";
import { BlogPostPage } from "./pages/BlogPostPage";
import { AdminPage } from "./pages/AdminPage";
import { AdminRoute } from "./components/AdminRoute";
import { AdminLoginPage } from "./pages/AdminLoginPage";

const queryClient = new QueryClient();

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <Router>
        <AppInner />
      </Router>
      <Toaster />
    </QueryClientProvider>
  );
}

function AppInner() {
  const studio = useLocation().pathname === "/";
  return (
    <div className={studio ? "" : "min-h-screen bg-background flex flex-col"}>
      {!studio && <Header />}
      <main className={studio ? "" : "flex-1"}>
        <Routes>
          <Route path="/" element={<StudioPage />} />
          <Route path="/projects" element={<Navigate to="/#work" replace />} />
          <Route path="/blog" element={<BlogPage />} />
          <Route path="/blog/:slug" element={<BlogPostPage />} />
          <Route path="/contact" element={<Navigate to="/#contact" replace />} />
          <Route path="/admin-login" element={<AdminLoginPage />} />
          <Route
            path="/admin"
            element={
              <AdminRoute>
                <AdminPage />
              </AdminRoute>
            }
          />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      {!studio && <Footer />}
    </div>
  );
}

function NotFound() {
  return (
    <div className="container py-24">
      <h1 className="text-5xl mb-4">Page not found</h1>
      <p className="text-lg mb-8">Nothing is built at this address.</p>
      <Link className="font-bold underline underline-offset-4" to="/">
        Go to the home page
      </Link>
    </div>
  );
}
