import { Link } from "react-router-dom";
import { LuHouse } from "react-icons/lu";

const Navbar = () => {
  return (
    <nav className="bg-violet-400 text-violet-950 font-semibold flex justify-between px-4 py-2">
      <div>
        <Link to="/" className="hover:text-violet-800">
          <LuHouse />
        </Link>
      </div>
      <div className="flex gap-2">
        <Link to="/page2" className="hover:text-violet-800">
          Page2
        </Link>
        <Link to="/page3" className="hover:text-violet-800">
          Page3
        </Link>
        <Link to="/page4" className="hover:text-violet-800">
          Page4
        </Link>
      </div>
    </nav>
  );
};

export default Navbar;
