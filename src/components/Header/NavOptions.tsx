interface LinkInterface {
    text: string;
    link: string;
}

export default function NavOptions() {
  const links: LinkInterface[] = [
    { text: "Home", link: "/" },
    { text: "About", link: "/" },
    { text: "Notes", link: "/" },
    { text: "Contact", link: "/" },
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
