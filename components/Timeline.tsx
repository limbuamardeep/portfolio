import { cn } from "@/lib/utils";

export type TimelineItem = {
  title: string;
  detail?: string;
  period: string;
  current?: boolean;
};

export function Timeline({ items }: { items: TimelineItem[] }) {
  return (
    <ol>
      {items.map((item, index) => {
        // The line runs from the first marker to the last, not past them.
        const line = cn(
          "absolute left-1/2 w-0.5 -translate-x-1/2",
          index === 0 ? "top-1/2" : "top-0",
          index === items.length - 1 ? "bottom-1/2" : "bottom-0",
        );
        return (
          <li key={item.title} className="group grid grid-cols-[1rem_1fr] gap-x-5 sm:gap-x-8">
            <div aria-hidden="true" className="relative">
              <span className={cn(line, "bg-border")} />
              <span className="timeline-draw absolute inset-0">
                <span className={cn(line, "bg-accent")} />
              </span>
              <span
                className={cn(
                  "timeline-node absolute top-1/2 left-1/2 size-3 -translate-1/2 rotate-45 border-2 border-accent group-hover:bg-accent",
                  item.current ? "bg-accent" : "bg-background",
                )}
              />
            </div>
            <div className="reveal grid items-center gap-x-8 py-4 sm:grid-cols-[1fr_auto]">
              <div>
                <h3 className="text-xl font-medium tracking-tight">{item.title}</h3>
                {item.detail && <p className="mt-1 text-muted">{item.detail}</p>}
              </div>
              <p className={cn("text-sm", item.current ? "text-accent" : "text-muted")}>
                {item.period}
              </p>
            </div>
          </li>
        );
      })}
    </ol>
  );
}
