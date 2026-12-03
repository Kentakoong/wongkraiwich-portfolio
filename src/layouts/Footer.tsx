import Link from "next/link";
import { Fragment } from "react";

const links = [
  { href: "https://github.com/kentakoong", label: "GitHub" },
  { href: "https://www.linkedin.com/in/wongkraiwich", label: "LinkedIn" },
];

export const Footer = () => (
  <footer className="bg-surface">
    <div className="mx-auto flex max-w-[980px] flex-col gap-2 px-5 py-6 text-caption text-tertiary-foreground sm:flex-row sm:items-center sm:justify-between">
      <p>
        Copyright &copy; {new Date().getFullYear()} Wongkraiwich Chuenchomphu.
      </p>
      <ul className="-ml-2 flex items-center">
        {links.map((link, i) => (
          <Fragment key={link.label}>
            {i > 0 && (
              // A short rule at text height, not the full 44px tap target
              <li aria-hidden="true" className="h-3 w-px bg-separator" />
            )}
            <li>
              <Link
                className="flex min-h-11 items-center px-2 text-muted-foreground transition-colors hover:text-foreground hover:underline sm:min-h-6"
                href={link.href}
                rel="noopener noreferrer"
                target="_blank"
              >
                {link.label}
              </Link>
            </li>
          </Fragment>
        ))}
      </ul>
    </div>
  </footer>
);
