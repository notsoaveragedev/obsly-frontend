import { cn } from "@/lib/utils";
import type { DemoPhase } from "./use-explain-demo";

function CartScreen() {
  return (
    <>
      <p className="text-[0.6875rem] font-semibold">Your cart</p>
      <div className="mt-2.5 border-y border-(--line) py-2 text-[0.5625rem]">
        <p className="flex justify-between font-medium">
          Desk lamp <span>$48</span>
        </p>
        <p className="mt-1 text-(--ink-soft)">Quantity 1</p>
        <p className="mt-1.5 text-(--cobalt)">Remove</p>
      </div>
      <p className="mt-2 flex justify-between text-[0.5625rem] font-semibold">
        Total <span>$48</span>
      </p>
      <p className="mt-auto rounded-md bg-(--cobalt) py-1.5 text-center text-[0.5625rem] font-medium text-white">Pay now</p>
    </>
  );
}

function CrashScreen() {
  return (
    <div className="flex flex-1 flex-col px-1 pt-3">
      <p className="text-[0.6875rem] leading-tight font-semibold">This page could not load</p>
      <p className="mt-1.5 hidden text-[0.5625rem] leading-snug text-(--ink-soft) lg:block">Something went wrong. Try again.</p>
      <p className="mt-auto rounded-md border border-(--line) py-1.5 text-center text-[0.5625rem] font-medium">Reload</p>
    </div>
  );
}

// what the shopper saw, next to what the developer sees
export function ShopperPhone({ phase }: { phase: DemoPhase }) {
  const isCrashed = phase !== "typing";
  return (
    <div aria-hidden className="aspect-[9/17] rounded-[1.4rem] bg-(--night) p-1.5 shadow-[0_24px_40px_-12px_rgb(10_10_30/0.5)]">
      <div className="relative size-full overflow-hidden rounded-[1.05rem] bg-(--stone)">
        <div className="flex size-full flex-col px-2.5 pt-4 pb-2.5">
          <CartScreen />
        </div>
        <div
          className={cn(
            "absolute inset-0 flex bg-white p-2 transition-transform duration-500 ease-(--ease-out)",
            !isCrashed && "translate-y-full",
          )}
        >
          <CrashScreen />
        </div>
      </div>
    </div>
  );
}
