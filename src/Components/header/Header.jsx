// import { useEffect, useState } from 'react';
// import './header.css';

// export default function Header() {

//   const [showModel, setShowModel] = useState(false);
//   const [theme, setTheme] = useState(localStorage.getItem("currentMode") ?? "dark");

//   useEffect(() => {
//     if (theme === "light") {
//       document.body.classList.remove('dark');
//       document.body.classList.add("light");
//     } else {
//       document.body.classList.remove('light');
//       document.body.classList.add("dark");
//     }
//   }, [theme]);

//   const closeMenu = () => setShowModel(false);

//   return (
//     <header className='flex'>

//       <button onClick={() => setShowModel(true)} className='menu icon-menu flex'></button>

//       <nav>
//         <ul className='flex'>
//           <li><a href="#about">About</a></li>
//           <li><a href="#skill">Skills</a></li>
//           <li><a href="#projects">Projects</a></li>
//           <li><a href="#contact">Contact</a></li>
//         </ul>
//       </nav>

//       <button onClick={() => {
//         localStorage.setItem("currentMode", theme === "dark" ? "light" : "dark");
//         setTheme(localStorage.getItem("currentMode"));
//       }} className='mode flex'>
//         {theme === "dark" ? (
//           <span className='icon-moon-o'></span>
//         ) : (
//           <span className='icon-sun'></span>
//         )}
//       </button>

//       {/* 🔥 MOBILE MENU */}
//       {showModel && (
//         <div className="overlay" onClick={closeMenu}>

//           <div className="mobile-menu" onClick={(e) => e.stopPropagation()}>

//             <div className="menu-header">
//               <span>Menu</span>
//               <button className='icon-close' onClick={closeMenu}></button>
//             </div>

//             <ul>
//               <li><a onClick={closeMenu} href="#about">About</a></li>
//               <li><a onClick={closeMenu} href="#skill">Skills</a></li>
//               <li><a onClick={closeMenu} href="#projects">Projects</a></li>
//               <li><a onClick={closeMenu} href="#contact">Contact</a></li>
//             </ul>

//           </div>

//         </div>
//       )}

//     </header>
//   );
// }



import { useEffect, useState } from 'react';
import './header.css';

export default function Header() {

  const [showModel, setShowModel] = useState(false);
  const [theme, setTheme] = useState(localStorage.getItem("currentMode") ?? "dark");
  const [active, setActive] = useState("#about");

  const sections = ["#about", "#skill", "#projects", "#contact"];

  // THEME
  useEffect(() => {
    if (theme === "light") {
      document.body.classList.remove('dark');
      document.body.classList.add("light");
    } else {
      document.body.classList.remove('light');
      document.body.classList.add("dark");
    }
  }, [theme]);

  // SCROLL SPY
  useEffect(() => {
    const handleScroll = () => {
      let current = "";

      sections.forEach((id) => {
        const section = document.querySelector(id);
        if (section) {
          const sectionTop = section.offsetTop - 120;
          if (window.scrollY >= sectionTop) {
            current = id;
          }
        }
      });

      if (current) setActive(current);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const closeMenu = () => setShowModel(false);

  const links = [
    { id: "#about", label: "About" },
    { id: "#skill", label: "Skills" },
    { id: "#projects", label: "Projects" },
    { id: "#contact", label: "Contact" },
  ];

  return (
    <header className="header">

      {/* 👑 LOGO */}
      <div className="logo">
        Ziad <span>Khaled</span>
      </div>

      {/* NAV */}
      <nav>
        <ul className="flex">
          {links.map(link => (
            <li key={link.id}>
              <a
                href={link.id}
                className={active === link.id ? "active" : ""}
                onClick={() => setActive(link.id)}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      {/* RIGHT SIDE */}
      <div className="right-actions">

        {/* MENU */}
        <button
          onClick={() => setShowModel(true)}
          className="menu icon-menu"
        ></button>

        {/* THEME */}
        <button
          onClick={() => {
            localStorage.setItem("currentMode", theme === "dark" ? "light" : "dark");
            setTheme(localStorage.getItem("currentMode"));
          }}
          className="mode"
        >
          {theme === "dark"
            ? <span className="icon-moon-o"></span>
            : <span className="icon-sun"></span>
          }
        </button>
      </div>

      {/* MOBILE MENU */}
      {showModel && (
        <div className="overlay" onClick={closeMenu}>
          <div className="mobile-menu" onClick={(e) => e.stopPropagation()}>

            <div className="menu-header">
              <span>Menu</span>
              <button className="icon-close" onClick={closeMenu}></button>
            </div>

            <ul>
              {links.map(link => (
                <li key={link.id}>
                  <a
                    href={link.id}
                    onClick={() => {
                      setActive(link.id);
                      closeMenu();
                    }}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>

          </div>
        </div>
      )}

    </header>
  );
}