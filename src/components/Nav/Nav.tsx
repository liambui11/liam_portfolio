// src/components/Nav/Nav.tsx
import { type FC, useState, useRef, useLayoutEffect } from "react";
import { Menu, X } from "lucide-react";
import gsap from "gsap";
import { personal } from "../../data/personal";
import { useLocation, Link } from "react-router-dom";

const navLinks = [
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Projects", href: "#projects" },
  { name: "Achievements", href: "#achievements" },
  { name: "Contact", href: "#contact" },
];

const Nav: FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const navRef = useRef<HTMLElement | null>(null);
  const location = useLocation();
  const isHome = location.pathname === "/";

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      // Hover animations for nav links
      const links = document.querySelectorAll('[data-gsap="nav-link"]');
      links.forEach((link) => {
        const underline = link.querySelector('[data-gsap="nav-underline"]');

        link.addEventListener("mouseenter", () => {
          gsap.to(underline, {
            scaleX: 1,
            duration: 0.25,
            transformOrigin: "left",
            ease: "power1.out",
          });
        });

        link.addEventListener("mouseleave", () => {
          gsap.to(underline, {
            scaleX: 0,
            duration: 0.25,
            transformOrigin: "right",
            ease: "power1.out",
          });
        });
      });
    }, navRef);

    return () => ctx.revert();
  }, []);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (isHome && href.startsWith("#")) {
      e.preventDefault();
      const id = href.replace("#", "");
      const element = document.getElementById(id);
      if (element) {
        element.scrollIntoView({ behavior: "smooth" });
      }
      setIsOpen(false);
    }
  };

  return (
    <nav
      ref={navRef}
      className="fixed top-0 left-0 right-0 z-50 h-16 bg-offwhite/90 backdrop-blur-md border-b border-gray-300 px-6 md:px-10"
    >
      <div className="max-w-7xl mx-auto h-full flex items-center justify-between">
        {/* Logo */}
        <Link
          to="/#hero"
          className="font-serif text-xl text-black font-bold tracking-tight"
          onClick={(e) => handleLinkClick(e, "#hero")}
        >
          {personal.nickname}Portfolio<span className="text-red">.</span>
        </Link>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={isHome ? link.href : `/${link.href}`}
              data-gsap="nav-link"
              className="relative text-[13px] font-semibold uppercase tracking-widest text-gray-700 hover:text-black transition-colors py-2"
              onClick={(e) => handleLinkClick(e, link.href)}
            >
              {link.name}
              <span
                data-gsap="nav-underline"
                className="absolute bottom-0 left-0 w-full h-0.5 bg-red scale-x-0"
              ></span>
            </Link>
          ))}
          <a
            href={`mailto:${personal.email}`}
            className="bg-red hover:bg-red-light text-white text-[12px] font-bold uppercase tracking-widest px-5 py-2.5 rounded-md transition-colors"
          >
            Hire Me
          </a>
        </div>

        {/* Mobile Toggle */}
        <button
          className="md:hidden text-black p-2"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle Menu"
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <div
        className={`fixed inset-0 top-16 bg-offwhite z-40 transition-transform duration-300 ease-in-out md:hidden ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex flex-col items-center justify-center h-full gap-8 p-10">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={isHome ? link.href : `/${link.href}`}
              className="font-serif text-3xl text-black"
              onClick={(e) => handleLinkClick(e, link.href)}
            >
              {link.name}
            </Link>
          ))}
          <a
            href={`mailto:${personal.email}`}
            className="bg-red text-white text-lg font-bold uppercase tracking-widest px-10 py-4 rounded-lg mt-4"
            onClick={() => setIsOpen(false)}
          >
            Hire Me
          </a>
        </div>
      </div>
    </nav>
  );
};

export default Nav;
