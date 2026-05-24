interface LinkInterface {
    text: string;
    link: string;
}

export default function NavOptions() {
  const links: LinkInterface[] = [
    { text: "Home", link: "/" },
    { text: "About", link: "/about" },
    { text: "Notes", link: "/notes" },
    { text: "Contact", link: "/contact" },
  ];

  return (
    <ul className="flex justify-end gap-6">
      {links.map((link) => (
        <li key={link.text}>
          <a href={link.link} className="text-jet-black/60 hover:text-jet-black no-underline">{link.text}</a>
        </li>
      ))}
    </ul>
  );
}
