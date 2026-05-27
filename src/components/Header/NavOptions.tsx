import { useState } from "react";

interface Link {
  text: string;
  link: string;
  id: number;
}

const links: Link[] = [
  { text: "About", link: "/about", id: 1 },
  { text: "Notes", link: "/notes", id: 2 },
  { text: "Contact", link: "/contact", id: 3 },
];

export default function NavOptions({ pathname }: { pathname: string }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <>
      <button
        type="button"
        className="md:hidden menu-toggle cursor-pointer"
        aria-expanded={isMenuOpen}
        aria-controls="site-nav"
        onClick={() => setIsMenuOpen(!isMenuOpen)}
      >
        <span className="sr-only">
          ${isMenuOpen ? "Close menu" : "Open menu"}
        </span>
        <span className="menu-toggle__bar"></span>
      </button>
      <ul
        id="site-nav"
        className={`max-md:border-b border-dove-gray max-md:transition-all max-md:duration-200 max-md:ease-in-out max-md:-translate-y-10 justify-end sm:flex-col md:flex-row p-4 md:p-0 gap-7 max-md:py-7 md:gap-6 ${isMenuOpen ? "opacity-100 max-md:translate-y-0 max-md:pointer-events-auto" : "max-md:opacity-0 max-md:pointer-events-none"} flex fixed left-0 top-15.75 md:top-0 md:relative w-screen text-left max-md:bg-charcoal`}
        aria-hidden={!isMenuOpen}
      >
        {links.map((link) => (
          <li key={link.id}>
            <a
              href={link.link}
              className={`${pathname.includes(link.link) ? "text-jet-black" : "text-jet-black/60"} hover:text-jet-black no-underline`}
              aria-current={pathname === link.link ? "page" : undefined}
            >
              {link.text}
            </a>
          </li>
        ))}
      </ul>
    </>
  );
}
