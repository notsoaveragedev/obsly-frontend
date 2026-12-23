import { cn } from "@/lib/utils";

type PanelProps = { title?: string; aside?: React.ReactNode; className?: string; isMain?: boolean; children: React.ReactNode };

// a smaller window floating in front of the app; on small screens only the main one shows
export function Panel({ title, aside, className, isMain, children }: PanelProps) {
  return (
    <div
      data-layer
      className={cn(
        "w-full max-w-[26rem] rounded-2xl border border-(--line) bg-white p-5 shadow-[0_24px_48px_-16px_rgb(10_14_50/0.4)] lg:absolute lg:max-w-none",
        !isMain && "max-lg:hidden",
        className,
      )}
    >
      {title && (
        <div className="mb-3.5 flex items-center justify-between">
          <p className="text-lg font-semibold tracking-tight">{title}</p>
          {aside}
        </div>
      )}
      {children}
    </div>
  );
}
