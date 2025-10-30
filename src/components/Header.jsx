 import { useState } from "react";
 import Logo from "../assets/images/logo.svg";
 import Menu from "../assets/images/icon-menu.svg";
 import Close from "../assets/images/icon-menu-close.svg";

 function Header() {
   const [isMenuOpen, setIsMenuOpen] = useState(false);
   const [activeLink, setActiveLink] = useState("Home");

   const links = ["Home", "New", "Popular", "Trending", "Categories"];

   const baseLinkClasses = "px-2 py-1 rounded transition-colors duration-200";
   const activeClasses = "bg-amber-400 text-white";
   const hoverClasses = "hover:bg-amber-400 hover:text-white";

   return (
     <header>
       <div className="flex justify-between items-center p-4">
         <img src={Logo} alt="Logo" />
         <nav className="hidden md:flex gap-8">
           {links.map((link) => (
             <a
               key={link}
               href={`#${link.toLowerCase()}`}
               onClick={() => setActiveLink(link)}
               className={`${baseLinkClasses} ${
                 activeLink === link ? activeClasses : hoverClasses
               }`}
             >
               {link}
             </a>
           ))}
         </nav>

      
         <button className="md:hidden" onClick={() => setIsMenuOpen(true)}>
           <img src={Menu} alt="Open Menu" />
         </button>
       </div>

    
       {isMenuOpen && (
         <div className="fixed top-0 right-0 bg-white h-full w-60 shadow-lg p-5 flex flex-col text-2xl z-50">
           <button
             className="h-9 w-8 mb-10 ml-auto cursor-pointer"
             onClick={() => setIsMenuOpen(false)}
           >
             <img src={Close} alt="Close Menu" />
           </button>

           {links.map((link) => (
             <a
               key={link}
               href={`#${link.toLowerCase()}`}
               onClick={() => {
                 setActiveLink(link);
                 setIsMenuOpen(false);
               }}
               className={`mb-4 ${baseLinkClasses} ${
                 activeLink === link ? activeClasses : hoverClasses
               }`}
             >
               {link}
             </a>
           ))}
         </div>
       )}
     </header>
   );
 }

 export default Header;
