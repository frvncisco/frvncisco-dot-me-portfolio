import { CornerMarks } from "@/components/corner-marks";
import { IconCircle } from "@/components/icons";

type HistoryItemProps = {
  icon: "work" | "education";
  title: string;
  org?: string;
  dates?: string;
  description?: string;
  /** A square image in public/, shown instead of the icon. */
  logo?: string;
};

// One job or course.
export function HistoryItem({ icon, title, org, dates, description, logo }: HistoryItemProps) {
  return (
    <div className="relative flex items-start gap-4 border bg-bg-deep p-5 sm:gap-5 sm:p-7">
      <CornerMarks />
      <IconCircle name={icon} logo={logo} />
      <div className="min-w-0 flex-1">
        <div className="flex flex-col items-start justify-between gap-x-4 gap-y-1 sm:flex-row sm:items-baseline">
          <h3 className="min-w-0 text-h3">
            {/* The space is outside the span: accessible names trim one inside it. */}
            {title} {org && <span className="font-normal text-muted-foreground">at {org}</span>}
          </h3>
          {dates && (
            <p className="font-mono text-meta text-muted-foreground sm:whitespace-nowrap">
              {dates}
            </p>
          )}
        </div>
        {description && <p className="mt-2 text-body text-muted-foreground">{description}</p>}
      </div>
    </div>
  );
}
