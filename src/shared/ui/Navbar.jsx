import { Hammer } from "lucide-react";

import { NavLink } from "react-router";

function Navbar() {
  return (
    <nav className="flex w-full items-center bg-orange-400/90 py-4">
      <div className="m-auto flex w-[90%] max-w-[1000px] items-center justify-center sm:justify-between">
        <h2 className="flex items-center gap-2 font-[Oswald] text-4xl text-white max-sm:hidden">
          <Hammer size={35} />
          EdilNova
        </h2>
        <ul className="flex items-center gap-4 font-[Oswald] text-lg text-white uppercase sm:text-xl">
          <NavLink to="/">
            <li>Home</li>
          </NavLink>
          <NavLink to="/chi-siamo">
            <li>Chi siamo</li>
          </NavLink>
          <NavLink to="/progetti">
            <li>Progetti</li>
          </NavLink>
          <NavLink to="/contatti">
            <li>Contatti</li>
          </NavLink>
        </ul>
      </div>
    </nav>
  );
}

export { Navbar };
