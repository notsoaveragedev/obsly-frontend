// darkens a painting where the words are, so they stay readable on its brightest parts
export function BannerScrim() {
  return (
    <div
      aria-hidden
      className="absolute inset-0 bg-linear-to-t from-(--cobalt-deep) via-(--cobalt-deep)/88 via-60% to-(--cobalt-deep)/68 md:bg-linear-to-r md:via-55% md:to-(--cobalt-deep)/10 xl:via-40% xl:to-transparent xl:to-80%"
    />
  );
}
