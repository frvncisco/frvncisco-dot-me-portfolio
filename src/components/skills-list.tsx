import { CornerMarks } from "@/components/corner-marks";
import { IconCircle, type IconName } from "@/components/icons";

export type SkillGroup = { icon: IconName; label: string; items: readonly string[] };

// Skills in named groups, as plain text: no levels, bars or logos.
export function SkillsList({ groups }: { groups: readonly SkillGroup[] }) {
  return (
    <div className="relative border bg-bg-deep px-5 sm:px-7 sm:py-1">
      <CornerMarks />
      <dl className="divide-y text-body">
        {groups.map(({ icon, label, items }) => (
          <div
            key={label}
            className="grid items-center gap-3 py-6 sm:grid-cols-[var(--skills-label)_minmax(0,1fr)] sm:gap-6"
          >
            <dt className="flex items-center gap-4 text-muted-foreground">
              <IconCircle name={icon} />
              {label}
            </dt>
            <dd className="min-w-0">{items.join(", ")}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
