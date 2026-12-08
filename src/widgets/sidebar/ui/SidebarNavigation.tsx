import { Link } from "react-router";

export function SidebarNavigation() {
  return (
    <div className="flex flex-col gap-2">
      <nav>
        <Link to="/">Главная</Link>
      </nav>
    </div>
  );
}
