import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/layout/container";
import { Button } from "@/components/ui/button";
import { figmaAssets } from "@/lib/figma-assets";
import { navItems } from "@/lib/landing-content";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-black/5 bg-white/95 backdrop-blur-md">
      <Container className="flex items-center justify-between gap-6 py-4">
        <Link href="/" className="relative block h-10 w-[180px] shrink-0 md:h-12 md:w-[220px]">
          <Image
            src={figmaAssets.logo}
            alt="Closed Loop Co."
            fill
            className="object-contain object-left"
            sizes="220px"
            priority
          />
        </Link>
        <nav className="hidden items-center gap-10 lg:flex">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-[15px] font-medium text-brand-black hover:text-brand-red"
            >
              {item.label}
            </Link>
          ))}
          <Button variant="dark" className="px-5 py-2.5 text-[15px]" href="#contact">
            Book a Call
          </Button>
        </nav>
      </Container>
    </header>
  );
}
