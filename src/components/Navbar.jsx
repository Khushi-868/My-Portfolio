import { NavLink } from "react-router-dom";

import { logo } from "../assets/images";

const Navbar = () => {
  return (
    <header className='header'>
      <NavLink to='/'>
        <img src={logo} alt='logo' className='w-18 h-18 object-contain' />
      </NavLink>
      <nav className='flex items-center gap-3 sm:gap-7 text-sm sm:text-lg font-medium'>
        <NavLink to='/about' className={({ isActive }) => isActive ? "text-orange-600" : "text-black" }>
          About
        </NavLink>
        <NavLink to='/projects' className={({ isActive }) => isActive ? "text-orange-600" : "text-black"}>
          Projects
        </NavLink>
        <NavLink to='/contact' className={({ isActive }) => isActive ? "text-orange-600" : "text-black"}>
          Contact
        </NavLink>
        <a 
          href='/resume.pdf' 
          target='_blank' 
          rel='noopener noreferrer'
          className='px-3 py-1.5 sm:px-4 sm:py-2 rounded-lg text-white bg-gradient-to-r from-[#ff7e5f] to-[#feb47b] shadow-md hover:shadow-lg transition-all text-xs sm:text-sm font-semibold'
        >
          Resume
        </a>
      </nav>
    </header>
  );
};

export default Navbar;