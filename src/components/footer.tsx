import { Icon } from "@/components/icons";
import { OutLink } from "@/components/out-link";
import { DATA } from "@/data/resume";

const LINKS = [
  { name: "Email", icon: "email", href: `mailto:${DATA.contact.email}` },
  { name: "GitHub", icon: "github", href: DATA.contact.social.GitHub },
  { name: "LinkedIn", icon: "linkedin", href: DATA.contact.social.LinkedIn },
] as const;

export function Footer() {
  return (
    <footer className="min-h-(--footer-height-mobile) px-5 py-8 group-data-no-lines/page:border-t md:min-h-(--footer-height) md:px-8 md:py-12">
      <div className="flex flex-wrap items-center justify-between gap-3 md:flex-nowrap md:gap-6">
        <span className="font-name text-footer-name italic">{DATA.name}</span>
        <nav aria-label="Social links" className="flex gap-1">
          {LINKS.map(({ name, icon, href }) => (
            <OutLink
              key={name}
              href={href}
              aria-label={name}
              title={name}
              className="flex size-(--control-touch) items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
            >
              <Icon name={icon} />
            </OutLink>
          ))}
        </nav>
      </div>
    </footer>
  );
}
