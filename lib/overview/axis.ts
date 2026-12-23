import { format, subMinutes } from "date-fns";
import { NOW } from "@/lib/mock/now";
import { rangeHours, type Range } from "./timeline";

const STEPS = [1, 2, 3, 4, 6, 8, 10];

// the next round number above the tallest point
export function niceMax(value: number, least = 4) {
  const power = 10 ** Math.floor(Math.log10(Math.max(value, least / 10)));
  return Math.max(least, (STEPS.find((step) => step * power >= value) ?? 10) * power);
}

const timeAt = (hours: number) => subMinutes(NOW, hours * 60);

// every six hours for a day, otherwise every midnight; position is a percentage from the left
export function axisTicks(range: Range) {
  const hours = rangeHours(range);
  const isOneDay = hours === 24;
  const step = isOneDay ? 6 : 24;

  const ticks = [];
  for (let ago = NOW.getHours() % step; ago <= hours; ago += step) {
    const label = ago === 0 ? "Now" : format(timeAt(ago), isOneDay ? "HH:mm" : "EEE d");
    ticks.push({ label, position: (1 - ago / hours) * 100 });
  }
  return ticks.reverse();
}

// how much time one point covers
export const bucketName = ({ hoursPerBucket }: Range) => (hoursPerBucket < 1 ? `${hoursPerBucket * 60} minutes` : `${hoursPerBucket} hours`);

// "14:00", with the day in front when the range is longer than one
export function bucketTime(index: number, range: Range) {
  const start = (range.buckets - index) * range.hoursPerBucket;
  return format(timeAt(start), rangeHours(range) > 24 ? "EEE HH:mm" : "HH:mm");
}

export function bucketLabel(index: number, { buckets, hoursPerBucket }: Range) {
  const start = (buckets - index) * hoursPerBucket;
  return `${format(timeAt(start), "EEE HH:mm")} to ${format(timeAt(start - hoursPerBucket), "HH:mm")}`;
}
