// users per three hours over three days; they add up to 96
const USERS = [0, 0, 1, 4, 8, 9, 5, 1, 0, 1, 1, 5, 10, 11, 6, 1, 0, 0, 1, 5, 11, 10, 5, 1];
const PEAK = Math.max(...USERS);
const DAYS = ["2 days ago", "Yesterday", "Today"];

export function Reach() {
  return (
    <div className="grid flex-1 gap-6 lg:grid-cols-[auto_1fr] lg:gap-14">
      <p className="self-end text-lg text-(--ink-soft)">
        <span className="block text-7xl leading-none font-semibold tracking-[-0.05em] text-(--cobalt) lg:text-[7.5rem]">96</span>
        users affected
      </p>
      <div aria-hidden className="flex min-h-40 flex-col">
        <div className="flex flex-1 items-end gap-1 lg:gap-1.5">
          {USERS.map((count, i) => (
            <span
              key={i}
              className="ask-bar flex-1 origin-bottom rounded-t-sm bg-(--cobalt)"
              style={{ height: `max(3px, ${(count / PEAK) * 100}%)`, animationDelay: `${600 + i * 25}ms` }}
            />
          ))}
        </div>
        <div className="mt-2.5 grid grid-cols-3 border-t border-(--cobalt-200) pt-2 font-mono text-xs text-(--ink-soft)">
          {DAYS.map((day) => (
            <span key={day}>{day}</span>
          ))}
        </div>
      </div>
    </div>
  );
}
