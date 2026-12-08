import { Link } from "react-router";
import { menuItems } from "../data/menu-items";

const Navmenu = () => {
  return (
    <nav className="w-2/12 hidden md:block">
      <ul className=" flex items-center justify-start gap-4">
        {menuItems.map((l, i) => (
          <Link key={i} className=" text-white text-base" to={l.url}>
            {l.label}
          </Link>
        ))}
      </ul>
    </nav>
  );
};

export default Navmenu;
