import { Link } from "react-router-dom";

export function Footer() {
  return (
    <footer className="bg-[#0c0c0c] text-[#f6f7f5]">
      <div className="container flex min-h-18 items-center justify-between">
        <span>© {new Date().getFullYear()} Tanay Mitra</span>
        <Link to="/admin" className="flex min-h-11 items-center underline underline-offset-4">
          Admin
        </Link>
      </div>
    </footer>
  );
}
