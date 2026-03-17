import "../css/Navbar.css";
import { useState, useRef, useEffect } from "react";
import { Link } from "react-scroll";
import { createPortal } from "react-dom";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [shouldRender, setShouldRender] = useState(false); // for smooth closing
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);
  const [navRect, setNavRect] = useState(null);
  const navRef = useRef(null);

  // Detect resize
  useEffect(() => {
    const resize = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener("resize", resize);
    return () => window.removeEventListener("resize", resize);
  }, []);

  // Get navbar position
  useEffect(() => {
    if (navRef.current) {
      setNavRect(navRef.current.getBoundingClientRect());
    }
  }, [isOpen, isMobile]);

  // Handle smooth unmount for closing animation
  useEffect(() => {
    if (isOpen) {
      setShouldRender(true);
    } else {
      const timeout = setTimeout(() => setShouldRender(false), 350); // match animation duration
      return () => clearTimeout(timeout);
    }
  }, [isOpen]);

  // NavLinks component
  const NavLinks = () => (
    <ul className="flex flex-col items-center bg-white/10 backdrop-blur-xl border-b border-white/20">
      {["Home", "Sample", "Analyze"].map((text, i) => (
        <li
          key={text}
          style={{ animationDelay: `${i * 120}ms`, animationFillMode: "forwards" }}
          className="opacity-0 translate-y-[-5px] animate-[linkdrop_0.4s_ease-out_forwards] py-3"
        >
          <Link
            to={text.toLowerCase()}
            smooth
            duration={500}
            className="nav-link"
            onClick={() => setIsOpen(false)}
          >
            {text}
          </Link>
        </li>
      ))}
    </ul>
  );

  return (
    <>
      {/* NAVBAR */}
      <nav id="nav" ref={navRef}>
        <div id="NAVlogo">
          <h1>CodeAnalyzer</h1>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth="1.5"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M4.26 10.147a60.438 60.438 0 0 0-.491 6.347A48.62 48.62 0 0 1 12 20.904a48.62 48.62 0 0 1 8.232-4.41 60.46 60.46 0 0 0-.491-6.347m-15.482 0a50.636 50.636 0 0 0-2.658-.813A59.906 59.906 0 0 1 12 3.493a59.903 59.903 0 0 1 10.399 5.84c-.896.248-1.783.52-2.658.814m-15.482 0A50.717 50.717 0 0 1 12 13.489a50.702 50.702 0 0 1 7.74-3.342M6.75 15a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5Zm0 0v-3.675A55.378 55.378 0 0 1 12 8.443m-7.007 11.55A5.981 5.981 0 0 0 6.75 15.75v-1.5"
            />
          </svg>
        </div>

        {/* Desktop */}
        {!isMobile && (
          <ul id="navlist">
            <li>
              <Link to="header" smooth duration={500} className="nav-link">
                Home
              </Link>
            </li>
            <li>
              <Link to="Sample" smooth duration={500} className="nav-link">
                Sample
              </Link>
            </li>
            <li>
              <Link to="Analyze" smooth duration={500} className="nav-link">
                Analyze
              </Link>
            </li>
          </ul>
        )}

        {/* Hamburger */}
        {isMobile && (
          <button id="hamburger-menu" onClick={() => setIsOpen(!isOpen)}>
            <div className={isOpen ? "line rotate-45 translate-y-2" : "line"}></div>
            <div className={isOpen ? "line opacity-0" : "line"}></div>
            <div className={isOpen ? "line -rotate-45 -translate-y-2" : "line"}></div>
          </button>
        )}
      </nav>

      {/* MOBILE DROPDOWN (Portal) */}
      {isMobile && shouldRender && navRect &&
        createPortal(
          <div
            style={{
              position: "fixed",
              top: navRect.bottom,
              left: navRect.left,
              width: navRect.width,
              zIndex: 49,
            }}
            className={`bg-white/2% backdrop-blur-xl transition-all duration-[350ms] ease-in-out
              ${isOpen ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-3"}`}
          >
            <NavLinks />
          </div>,
          document.body
        )}
    </>
  );
};

export default Navbar;