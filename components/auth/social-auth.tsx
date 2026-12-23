"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { APP_HOME, setToken } from "@/lib/auth";
import { ProviderButton } from "@/components/ui/provider-button";
import { GoogleMark, GitHubMark } from "@/components/brand-marks";

const PROVIDERS = [
  { name: "Google", icon: <GoogleMark /> },
  { name: "GitHub", icon: <GitHubMark /> },
];

type SocialAuthProps = { disabled: boolean; onStart: () => void };

export function SocialAuth({ disabled, onStart }: SocialAuthProps) {
  const router = useRouter();
  const [chosen, setChosen] = useState<string>();

  // demo: pretend the OAuth round-trip succeeded, then enter the app
  const start = (provider: string) => {
    setChosen(provider);
    onStart();
    setToken();
    setTimeout(() => router.push(APP_HOME), 900);
  };

  return (
    <div className="grid grid-cols-2 gap-2.5">
      {PROVIDERS.map(({ name, icon }) => (
        <ProviderButton
          key={name}
          icon={icon}
          label={name}
          ariaLabel={`Continue with ${name}`}
          busy={chosen === name}
          disabled={disabled}
          onClick={() => start(name)}
        />
      ))}
    </div>
  );
}
