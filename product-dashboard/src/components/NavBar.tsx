import NavLink from "./NavLink";

const links = [
  { href: "/", label: "Home" },
  { href: "/products", label: "Products" },
  { href: "/about", label: "About" },
  { href: "/help", label: "Help" },
];

export default function NavBar() {
  return (
    <header className="border-b border-zinc-200 bg-white">
      <nav aria-label="Main navigation" className="mx-auto flex w-full max-w-6xl items-center justify-between px-4 py-4">
        <NavLink href="/"><span className="font-bold tracking-tight text-zinc-950">Product Inventory</span></NavLink>
        <div className="flex items-center gap-6">
          {links.map((link) => <NavLink href={link.href} key={link.href}>{link.label}</NavLink>)}
        </div>
      </nav>
    </header>
  );
}
