import { ExternalLink } from "@/components/action/ExternalLink";
import { social } from "@/constants/social";

// Pages are prerendered, so this is the build year
const year = new Date().getFullYear();

const linkClass =
  "flex min-h-11 items-center px-2 text-muted-foreground transition-colors hover:text-foreground hover:underline sm:min-h-6";

export const Footer = () => (
  <footer className="bg-surface">
    <div className="mx-auto flex max-w-[980px] flex-col gap-2 px-5 py-6 text-caption text-tertiary-foreground sm:flex-row sm:items-center sm:justify-between">
      <p>Copyright &copy; {year} Wongkraiwich Chuenchomphu.</p>
      <div className="-ml-2 flex items-center">
        <ExternalLink className={linkClass} href={social.github}>
          GitHub
        </ExternalLink>
        {/* A short rule at text height, not the full 44px tap target */}
        <span aria-hidden="true" className="h-3 w-px bg-separator" />
        <ExternalLink className={linkClass} href={social.linkedin}>
          LinkedIn
        </ExternalLink>
      </div>
    </div>
  </footer>
);
