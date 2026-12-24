import { Link, useLocation } from "react-router-dom";

const LINKS = [
  { name: "Work", to: "/#work" },
  { name: "Blog", to: "/blog" },
  { name: "Contact", to: "/#contact" },
];

export function Header() {
  const { pathname } = useLocation();

  return (
    <header className="container pt-4">
      <nav className="flex w-fit items-center gap-1 rounded-xl bg-card p-1 text-[15px] font-medium" aria-label="Main">
        <Link to="/" className="flex h-11 items-center rounded-lg px-3 font-bold hover:bg-muted sm:px-4">
          Tanay Mitra
        </Link>
        {LINKS.map(({ name, to }) => {
          const current = pathname.startsWith(to);
          return (
            <Link
              key={to}
              to={to}
              aria-current={current ? "page" : undefined}
              className="flex h-11 items-center rounded-lg px-3 hover:bg-muted aria-[current]:bg-primary aria-[current]:text-primary-foreground sm:px-4"
            >
              {name}
            </Link>
          );
        })}
      </nav>
    </header>
  );
}
