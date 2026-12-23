import { cn } from "@/lib/utils";

// initials avatar (or an uploaded image) used across members / account / org
export function Avatar({ initials, tone, size = 28, src }: { initials: string; tone?: string; size?: number; src?: string }) {
  if (src) {
    return (
      <span
        className="flex shrink-0 rounded-full bg-cover bg-center"
        style={{ width: size, height: size, backgroundImage: `url(${src})` }}
      />
    );
  }
  return (
    <span
      className={cn(
        "flex shrink-0 items-center justify-center rounded-full font-semibold",
        tone ?? "bg-(--cobalt-100) text-(--cobalt-700)",
      )}
      style={{ width: size, height: size, fontSize: size * 0.36 }}
    >
      {initials}
    </span>
  );
}
