//* REACT IMPORTS
import { useState, useEffect, useRef } from "react";

//* REACT ROUTER DOM IMPORT
import { Link, useLocation } from "react-router-dom";

//* GSAP IMPORTS
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";

//* CONSTANTS IMPORT
import { NAV_LINKS } from "../../constants/index";

//* IMAGES IMPORTS
import Logo from "../../assets/images/logo/omg_logo.png";

const Navbar = () => {
  // STATES
  const [nav, setNav] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  // REFS
  const menuRef = useRef(null);
  const linksRef = useRef([]);
  const tl = useRef(null); // Timeline ref to control open/close smoothly

  // EFFECTS
  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = nav ? "hidden" : "auto";
  }, [nav]);

  // ROUTER ACCESS
  const location = useLocation();

  // GSAP TIMELINE
  useGSAP(() => {
    tl.current = gsap.timeline({ paused: true });

    // Slide-in for menu
    tl.current.fromTo(
      menuRef.current,
      { x: "-100%" },
      { x: "0%", duration: 0.6, ease: "power3.out" }
    );

    // Stagger links after menu slides in
    tl.current.fromTo(
      linksRef.current,
      { x: -20, opacity: 0 },
      {
        x: 0,
        opacity: 1,
        duration: 0.4,
        stagger: 0.1,
        ease: "power2.out",
      },
      "-=0.2" // overlap slightly with the menu slide
    );
  }, []);

  // Open/close animation controller
  useEffect(() => {
    if (tl.current) {
      if (nav) tl.current.play();
      else tl.current.reverse();
    }
  }, [nav]);

  return (
    <header
      className={`fixed top-0 right-0 left-0 z-50 transition-colors duration-300 ease-linear ${
        isScrolled ? "bg-black/20 backdrop-blur-sm" : "bg-transparent"
      }`}
    >
      <div
        className={`navbar-container padding-container flex items-center justify-between transition-[padding] duration-200 ease-linear ${
          isScrolled ? "p-2" : "p-4"
        }`}
      >
        {/* Logo */}
        <Link to="/" className="flex items-center">
          <img src={Logo} alt="OMG logo" width={100} height={100} />
        </Link>

        {/* Desktop Navigation Links */}
        <nav aria-label="Main Navigation" className="hidden lg:flex">
          <ul className="flex space-x-6">
            {NAV_LINKS.map(({ key, href, label }) => {
              const isActive = location.pathname === href;
              return (
                <li key={key}>
                  <Link
                    to={href}
                    className={`relative block px-4 text-sm font-black tracking-widest whitespace-nowrap uppercase transition-colors duration-300 hover:text-crimson-rose ${
                      isActive ? "text-crimson-rose" : "text-white"
                    }`}
                    aria-current={isActive ? `${label} Page` : undefined}
                  >
                    {label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Quick Call Button */}
        <button className="bg-midnight-purple hidden items-center px-6 py-3 font-bold text-white uppercase lg:flex">
          book a quick call
          <span>
            <svg
              width="30px"
              height="30px"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M7 17L17 7M17 7H8M17 7V16"
                stroke="#ffffff"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </span>
        </button>

        {/* Mobile Navigation Toggle */}
        <button
          className="p-2 text-white lg:hidden"
          onClick={() => setNav(!nav)}
          aria-label="Toggle Navigation Menu"
          aria-expanded={nav}
        >
          <svg
            width="30px"
            height="30px"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M4 6H20M4 12H20M4 18H20"
              stroke="#ffffff"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>
      </div>

      {/* Mobile Menu */}
      <div
        ref={menuRef}
        className={`padding-container fixed top-0 left-0 z-50 h-full w-full bg-white p-4 lg:hidden ${
          nav ? "block" : "pointer-events-none"
        }`}
      >
        {/* Logo & Close */}
        <div className="flex items-center justify-between">
          <img src={Logo} alt="OMG Logo" width={100} height={100} />
          <button onClick={() => setNav(false)}>
            <svg
              width="30px"
              height="30px"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M20.7457 3.32851C20.3552 2.93798 19.722 2.93798 19.3315 3.32851L12.0371 10.6229L4.74275 3.32851C4.35223 2.93798 3.71906 2.93798 3.32854 3.32851C2.93801 3.71903 2.93801 4.3522 3.32854 4.74272L10.6229 12.0371L3.32856 19.3314C2.93803 19.722 2.93803 20.3551 3.32856 20.7457C3.71908 21.1362 4.35225 21.1362 4.74277 20.7457L12.0371 13.4513L19.3315 20.7457C19.722 21.1362 20.3552 21.1362 20.7457 20.7457C21.1362 20.3551 21.1362 19.722 20.7457 19.3315L13.4513 12.0371L20.7457 4.74272C21.1362 4.3522 21.1362 3.71903 20.7457 3.32851Z"
                fill="#0F0F0F"
              />
            </svg>
          </button>
        </div>

        {/* Mobile Navigation Links */}
        <ul className="mt-6 space-y-4 text-2xl font-black tracking-widest uppercase">
          {NAV_LINKS.map(({ key, href, label }, i) => {
            const isActive = location.pathname === href;
            return (
              <li
                key={key}
                ref={(el) => (linksRef.current[i] = el)}
                onClick={() => setNav(false)}
              >
                <Link
                  to={href}
                  className={`${isActive ? "text-crimson-rose" : "text-black"}`}
                  aria-current={isActive ? `${label} Page` : undefined}
                >
                  {label}
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </header>
  );
};

export default Navbar;
