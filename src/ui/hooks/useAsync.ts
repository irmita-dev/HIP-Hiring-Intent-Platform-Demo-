import { useEffect, useState } from "react";

type State<T> =
  | { status: "idle" | "loading"; data: null; error: null }
  | { status: "success"; data: T; error: null }
  | { status: "error"; data: null; error: Error };

export function useAsync<T>(fn: () => Promise<T>, deps: readonly unknown[]) {
  const [state, setState] = useState<State<T>>({ status: "idle", data: null, error: null });

  useEffect(() => {
    let cancelled = false;

    const run = async () => {
      setState({ status: "loading", data: null, error: null });
      try {
        const data = await fn();
        if (cancelled) return;
        setState({ status: "success", data, error: null });
      } catch (e) {
        if (cancelled) return;
        setState({ status: "error", data: null, error: e as Error });
      }
    };

    run();

    return () => {
      // I avoid setting state after unmount because async queries are common in UI.
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);

  return state;
}