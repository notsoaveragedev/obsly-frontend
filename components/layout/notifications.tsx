"use client";

import { useState } from "react";
import Link from "next/link";
import { Bell } from "lucide-react";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { NOTIFICATIONS, type Notification } from "@/lib/mock/notifications";
import { cn } from "@/lib/utils";

function NotificationRow({ item, onOpen }: { item: Notification; onOpen: () => void }) {
  return (
    <li>
      <Link
        href={item.href}
        onClick={onOpen}
        className="ring-focus grid grid-cols-[0.5rem_1fr_auto] gap-x-3 rounded-xl px-3 py-3 transition-colors hover:bg-accent"
      >
        <span className={cn("mt-1.5 size-2 rounded-full", item.unread && "bg-primary")}>
          {item.unread && <span className="sr-only">Unread</span>}
        </span>
        <span className={cn("text-sm", item.unread ? "font-semibold" : "font-medium")}>{item.title}</span>
        <span className="text-xs leading-5 text-muted-foreground">{item.time}</span>
        <span className="col-start-2 mt-0.5 text-sm leading-snug text-muted-foreground">{item.body}</span>
      </Link>
    </li>
  );
}

export function Notifications() {
  const [items, setItems] = useState(NOTIFICATIONS);
  const [isOpen, setIsOpen] = useState(false);
  const unread = items.filter((item) => item.unread).length;

  const markAllRead = () => setItems((all) => all.map((item) => ({ ...item, unread: false })));

  const openItem = (id: string) => {
    setItems((all) => all.map((item) => (item.id === id ? { ...item, unread: false } : item)));
    setIsOpen(false);
  };

  return (
    <Popover open={isOpen} onOpenChange={setIsOpen}>
      <PopoverTrigger
        aria-label={unread ? `Notifications, ${unread} unread` : "Notifications"}
        className="ring-focus relative flex size-10 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-accent hover:text-foreground aria-expanded:bg-accent aria-expanded:text-foreground"
      >
        <Bell size={18} />
        {unread > 0 && <span className="absolute top-2 right-2 size-2 rounded-full bg-primary ring-2 ring-shell" />}
      </PopoverTrigger>
      <PopoverContent align="end" className="w-96 max-w-[calc(100vw-1.5rem)]">
        <div className="flex h-14 items-center justify-between border-b border-border px-5">
          <p className="font-semibold tracking-tight">Notifications</p>
          {unread > 0 && (
            <button onClick={markAllRead} className="ring-focus -mr-2 h-10 rounded-lg px-2 text-sm font-medium text-primary hover:underline">
              Mark all read
            </button>
          )}
        </div>
        <ul className="max-h-[26rem] overflow-y-auto p-2">
          {items.map((item) => (
            <NotificationRow key={item.id} item={item} onOpen={() => openItem(item.id)} />
          ))}
        </ul>
      </PopoverContent>
    </Popover>
  );
}
