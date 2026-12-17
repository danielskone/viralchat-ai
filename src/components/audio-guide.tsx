"use client";
import { useEffect, useSyncExternalStore } from "react";
import { usePathname } from "next/navigation";
import { Headphones, Pause, Play, Square, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { guideForPath } from "@/lib/audio-guides";

// One shared narrator for the whole app, built on the browser's own
// text-to-speech (speechSynthesis). It needs no API key and costs nothing.
// Lines are spoken one at a time: Chrome cuts off long utterances, and it lets
// us show the current line as a caption.

type State = { id: string | null; title: string; lines: string[]; index: number; status: "idle" | "playing" | "paused"; rate: number };

let state: State = { id: null, title: "", lines: [], index: 0, status: "idle", rate: 1 };
const listeners = new Set<() => void>();
const set = (patch: Partial<State>) => {
  state = { ...state, ...patch };
  listeners.forEach((l) => l());
};
const subscribe = (l: () => void) => {
  listeners.add(l);
  return () => listeners.delete(l);
};
const idleState = state;

function supported() {
  return typeof window !== "undefined" && "speechSynthesis" in window;
}

function pickVoice(): SpeechSynthesisVoice | undefined {
  const voices = window.speechSynthesis.getVoices().filter((v) => v.lang.toLowerCase().startsWith("en"));
  const prefer = ["Natural", "Google US English", "Samantha", "Aria", "Jenny", "Ava", "Google UK English Female"];
  for (const name of prefer) {
    const v = voices.find((x) => x.name.includes(name));
    if (v) return v;
  }
  return voices.find((v) => v.lang === "en-US") ?? voices[0];
}

let run = 0; // bumps on every stop/start so stale "end" events are ignored

function speakFrom(index: number) {
  const synth = window.speechSynthesis;
  const myRun = ++run;
  synth.cancel();
  if (index >= state.lines.length) {
    set({ status: "idle", index: 0, id: null });
    return;
  }
  set({ index, status: "playing" });
  const u = new SpeechSynthesisUtterance(state.lines[index]);
  const voice = pickVoice();
  if (voice) u.voice = voice;
  u.lang = voice?.lang ?? "en-US";
  u.rate = state.rate;
  u.onend = () => {
    if (myRun === run && state.status === "playing") setTimeout(() => myRun === run && speakFrom(index + 1), 250);
  };
  u.onerror = (e) => {
    if (myRun === run && e.error !== "interrupted" && e.error !== "canceled") set({ status: "idle", id: null });
  };
  synth.speak(u);
}

export const narrator = {
  play(id: string, title: string, lines: string[], from = 0) {
    if (!supported()) return;
    set({ id, title, lines });
    speakFrom(from);
  },
  pause() {
    if (state.status !== "playing") return;
    // Pause by stopping after noting the line, then resume from that line.
    // (speechSynthesis.pause is unreliable on Android and some desktops.)
    run++;
    window.speechSynthesis.cancel();
    set({ status: "paused" });
  },
  resume() {
    if (state.status === "paused") speakFrom(state.index);
  },
  stop() {
    if (!supported()) return;
    run++;
    window.speechSynthesis.cancel();
    set({ status: "idle", index: 0, id: null });
  },
  skip(delta: number) {
    if (state.status === "idle") return;
    speakFrom(Math.max(0, Math.min(state.lines.length - 1, state.index + delta)));
  },
  setRate(rate: number) {
    set({ rate });
    if (state.status === "playing") speakFrom(state.index);
  },
};

export function useNarrator() {
  return useSyncExternalStore(subscribe, () => state, () => idleState);
}

const noSubscribe = () => () => {};

function useSupported() {
  const ok = useSyncExternalStore(noSubscribe, supported, () => false);
  useEffect(() => {
    if (!ok) return;
    window.speechSynthesis.getVoices(); // starts loading voices early
    const stop = () => window.speechSynthesis.cancel();
    window.addEventListener("pagehide", stop);
    return () => window.removeEventListener("pagehide", stop);
  }, [ok]);
  return ok;
}

/** A Listen button for one guide, e.g. inside a Tutorial lesson. */
export function ListenButton({ id, title, lines, className }: { id: string; title: string; lines: string[]; className?: string }) {
  const ok = useSupported();
  const s = useNarrator();
  if (!ok) return null;
  const mine = s.id === id;
  const playing = mine && s.status === "playing";
  return (
    <button
      type="button"
      onClick={() => (playing ? narrator.pause() : mine && s.status === "paused" ? narrator.resume() : narrator.play(id, title, lines))}
      className={cn(
        "inline-flex h-8 items-center gap-1.5 rounded-full border px-3 text-xs font-medium transition-colors hover:bg-muted [&_svg]:size-3.5",
        mine && "border-primary text-primary",
        className,
      )}
      aria-label={playing ? `Pause audio guide: ${title}` : `Listen to audio guide: ${title}`}
    >
      {playing ? <Pause /> : <Play />} {playing ? "Pause" : mine && s.status === "paused" ? "Resume" : "Listen"}
    </button>
  );
}

const RATES = [0.85, 1, 1.25];
const HIDE_KEY = "vc-audio-guide-hidden";

/** Floating "Press play" audio guide for whichever section is open. */
export function AudioGuideDock() {
  const pathname = usePathname();
  const guide = guideForPath(pathname);
  const ok = useSupported();
  const s = useNarrator();
  const hidden = useSyncExternalStore(subscribe, () => localStorage.getItem(HIDE_KEY) === "1", () => false);
  const setHidden = (h: boolean) => {
    if (h) localStorage.setItem(HIDE_KEY, "1");
    else localStorage.removeItem(HIDE_KEY);
    listeners.forEach((l) => l());
  };
  // Stop talking about the old page when the person moves to another one.
  useEffect(() => {
    if (state.id?.startsWith("page:")) narrator.stop();
  }, [pathname]);

  if (!ok) return null;
  const active = s.status !== "idle";

  if (!active && (!guide || hidden)) {
    if (!guide) return null;
    return (
      <button
        type="button"
        onClick={() => {
          setHidden(false);
        }}
        className="brand-gradient fixed bottom-4 right-4 z-40 flex size-11 items-center justify-center rounded-full text-white shadow-lg [&_svg]:size-5"
        aria-label="Show audio guide"
        title="Audio guide"
      >
        <Headphones />
      </button>
    );
  }

  if (!active && guide) {
    return (
      <div className="fixed bottom-4 right-4 z-40 flex items-center gap-1 rounded-full border bg-card p-1 shadow-lg">
        <button
          type="button"
          onClick={() => narrator.play(`page:${guide.path}`, guide.title, guide.lines)}
          className="brand-gradient flex h-10 items-center gap-2 rounded-full pl-3 pr-4 text-sm font-medium text-white [&_svg]:size-4"
        >
          <Play className="fill-current" /> Listen: how to use {guide.title}
        </button>
        <button
          type="button"
          onClick={() => {
            setHidden(true);
          }}
          className="flex size-8 items-center justify-center rounded-full text-muted-foreground hover:bg-muted [&_svg]:size-4"
          aria-label="Hide audio guide"
        >
          <X />
        </button>
      </div>
    );
  }

  return (
    <div
      className="fixed inset-x-4 bottom-4 z-40 mx-auto max-w-md rounded-2xl border bg-card p-3 shadow-xl sm:left-auto sm:right-4 sm:mx-0 sm:w-96"
      role="region"
      aria-label="Audio guide player"
    >
      <div className="flex items-center gap-2">
        <span className="brand-gradient flex size-8 shrink-0 items-center justify-center rounded-full text-white [&_svg]:size-4">
          <Headphones />
        </span>
        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-semibold">{s.title}</p>
          <p className="text-xs text-muted-foreground">
            Part {s.index + 1} of {s.lines.length}
          </p>
        </div>
        <button
          type="button"
          onClick={() => narrator.setRate(RATES[(RATES.indexOf(s.rate) + 1) % RATES.length])}
          className="h-8 rounded-full border px-2 text-xs font-medium hover:bg-muted"
          aria-label="Change speaking speed"
          title="Speed"
        >
          {s.rate}×
        </button>
        <button
          type="button"
          onClick={() => (s.status === "playing" ? narrator.pause() : narrator.resume())}
          className="brand-gradient flex size-9 items-center justify-center rounded-full text-white [&_svg]:size-4"
          aria-label={s.status === "playing" ? "Pause" : "Play"}
        >
          {s.status === "playing" ? <Pause className="fill-current" /> : <Play className="fill-current" />}
        </button>
        <button
          type="button"
          onClick={() => narrator.stop()}
          className="flex size-8 items-center justify-center rounded-full text-muted-foreground hover:bg-muted [&_svg]:size-4"
          aria-label="Stop"
        >
          <Square />
        </button>
      </div>
      <p className="mt-2 rounded-lg bg-muted/60 px-3 py-2 text-sm leading-snug" aria-live="polite">
        {s.lines[s.index]}
      </p>
      <div className="mt-2 flex gap-1" aria-hidden>
        {s.lines.map((_, i) => (
          <button
            key={i}
            type="button"
            tabIndex={-1}
            onClick={() => narrator.skip(i - s.index)}
            className={cn("h-1.5 flex-1 rounded-full", i <= s.index ? "brand-gradient" : "bg-muted")}
          />
        ))}
      </div>
    </div>
  );
}
