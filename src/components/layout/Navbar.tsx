import { NavigationLink } from "@/components/layout/NavigationLink";
import { navigation } from "@/config/navigation";

export function Navbar() {
  return (
    <nav aria-label="Main navigation" className="hidden xl:block">
      <ul className="flex items-center gap-[clamp(2rem,2.45vw,4.5rem)]">
        {navigation.map((item) => (
          <li key={item.href}>
            <NavigationLink
              href={item.href}
              className="2xl:text-[clamp(1rem,1.05vw,1.875rem)]"
            >
              {item.label}
            </NavigationLink>
          </li>
        ))}
      </ul>
    </nav>
  );
}
