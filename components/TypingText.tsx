"use client";

import { useEffect, useState } from "react";
import type { ReactNode } from "react";

type SequenceProps = {
  name: string;
  role: string;
  children: (value: SequenceState) => ReactNode;
};

type SequenceState = { name: string; role: string };

export function TypingText({ name, role, children }: SequenceProps) {
  // An empty initial value is deterministic on SSR and during hydration.
  const [value, setValue] = useState<SequenceState>({ name: "", role: "" });

  useEffect(() => {
    let cancelled = false;
    let timer: number | undefined;
    const wait = (ms: number) => new Promise<void>(resolve => {
      timer = window.setTimeout(resolve, ms);
    });
    const typeLine = async (key: keyof SequenceState, text: string, speed: number) => {
      for (let index = 1; index <= text.length && !cancelled; index += 1) {
        setValue(current => ({ ...current, [key]: text.slice(0, index) }));
        await wait(speed);
      }
    };
    const run = async () => {
      while (!cancelled) {
        setValue({ name: "", role: "" });
        await typeLine("name", name, 100);
        await wait(2000);
        await typeLine("role", role, 55);
        await wait(3000);
        setValue({ name: "", role: "" });
        await wait(500);
      }
    };
    void run();
    return () => {
      cancelled = true;
      if (timer !== undefined) window.clearTimeout(timer);
    };
  }, [name, role]);

  return children(value);
}
