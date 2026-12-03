import Link from "next/link";

import { GitHub } from "@/components/icons/social/GitHub";
import { LinkedIn } from "@/components/icons/social/LinkedIn";

export default function ToolsPage() {
  return (
    <main>
      <div className="section text-center">
        <h1 className="text-display">Coming soon.</h1>
        <p className="mx-auto mt-4 max-w-prose text-lead text-muted-foreground">
          In the meanwhile, you can check out my LinkedIn and GitHub profiles.
        </p>
        <div className="mt-10 flex items-center justify-center gap-x-2">
          {socialLinks.map((link) => (
            <Link
              aria-label={link.label}
              className="group flex size-11 items-center justify-center"
              href={link.href}
              key={link.label}
              rel="noopener"
              target="_blank"
            >
              <link.icon className="size-6 fill-muted-foreground transition-colors duration-200 group-hover:fill-foreground" />
            </Link>
          ))}
        </div>
      </div>
    </main>
  );
}

const socialLinks = [
  { href: "https://github.com/kentakoong", label: "GitHub", icon: GitHub },
  {
    href: "https://www.linkedin.com/in/wongkraiwich",
    label: "LinkedIn",
    icon: LinkedIn,
  },
];
