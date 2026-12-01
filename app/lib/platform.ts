import { useSyncExternalStore } from "react";

const noop = () => () => {};

/** True on Apple platforms, so shortcuts read ⌘K there and Ctrl K elsewhere. */
export function useIsApple() {
  return useSyncExternalStore(
    noop,
    () => /Mac|iPhone|iPad|iPod/.test(navigator.platform || navigator.userAgent),
    () => true,
  );
}
