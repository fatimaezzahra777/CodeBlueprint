import Link from "next/link";

const links = [
  { href: "/", label: "Accueil" },
  { href: "/patterns", label: "Catalogue" },
  { href: "/categories/creational", label: "Creational" },
  { href: "/categories/structural", label: "Structural" },
  { href: "/categories/behavioral", label: "Behavioral" },
];

export default function Header() {
  return (
    <header className="border-b">
      <nav
        aria-label="Menu principal"
        className="mx-auto flex max-w-5xl flex-wrap items-center gap-4 p-4"
      >
        <Link href="/" className="mr-auto text-lg font-bold">
          CodeBlueprint
        </Link>
        {links.map((link) => (
          <Link key={link.href} href={link.href} className="hover:underline">
            {link.label}
          </Link>
        ))}
      </nav>
    </header>
  );
}