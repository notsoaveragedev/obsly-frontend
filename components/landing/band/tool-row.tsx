import type { Tool } from "@/lib/landing/stack";

type ToolRowProps = { label: string; tools: Tool[] };

export function ToolRow({ label, tools }: ToolRowProps) {
  return (
    <div className="grid items-center gap-x-8 gap-y-6 border-t border-white/12 py-10 lg:grid-cols-[11rem_1fr] lg:py-14">
      <h3 className="text-lg text-white/60">{label}</h3>
      <ul className="grid grid-cols-2 gap-y-7 sm:grid-cols-3 lg:grid-cols-6">
        {tools.map(({ name, icon: Icon, note }) => (
          <li key={name} className="group flex items-center gap-2.5 text-lg font-medium tracking-tight text-white">
            <Icon aria-hidden className="size-6 shrink-0 text-(--cobalt-400) transition-colors duration-300 group-hover:text-white" />
            <span>
              {name}
              {note && <span className="block text-sm font-normal tracking-normal text-white/60">{note}</span>}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
