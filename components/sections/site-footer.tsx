import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/layout/container";
import { figmaAssets } from "@/lib/figma-assets";
import { footer } from "@/lib/landing-content";

export function SiteFooter() {
  return (
    <footer className="border-t border-black/10 bg-white py-10">
      <Container className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
        <div className="space-y-3">
          <Link href="/" className="relative block h-10 w-[200px]">
            <Image
              src={figmaAssets.logo}
              alt="Closed Loop Co."
              fill
              className="object-contain object-left"
              sizes="200px"
            />
          </Link>
          <p className="text-[15px] text-muted">{footer.tagline}</p>
        </div>
        <nav className="flex flex-wrap gap-8 text-[15px] font-medium text-brand-black">
          {footer.links.map((label) => (
            <Link key={label} href="#" className="hover:text-brand-red">
              {label}
            </Link>
          ))}
        </nav>
      </Container>
    </footer>
  );
}
