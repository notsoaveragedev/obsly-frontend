import Link from "next/link";

type AuthPageProps = {
  title: string;
  sub?: React.ReactNode;
  switchTo: { prompt?: string; label: string; href: string };
  children: React.ReactNode;
};

// every account screen: a way out at the top, then a title and its form
export function AuthPage({ title, sub, switchTo, children }: AuthPageProps) {
  return (
    <>
      <p className="mx-auto w-full max-w-[27rem] text-right text-sm text-muted-foreground lg:max-w-none">
        {switchTo.prompt}{" "}
        <Link href={switchTo.href} className="auth-link">
          {switchTo.label}
        </Link>
      </p>
      <div className="auth-page mx-auto w-full max-w-[27rem] py-10 lg:my-auto">
        <div className="mb-8">
          <h1 className="brand-h3">{title}</h1>
          {sub && <p className="mt-3 text-pretty text-muted-foreground">{sub}</p>}
        </div>
        {children}
      </div>
    </>
  );
}
