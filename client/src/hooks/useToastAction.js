import { useCallback } from "react";
import { useToastStore } from "../stores/toastStore";
import { extractErrorMessage } from "../utils/handlerUtils";

/**
 * Returns `run(action, { success, onSuccess })`.
 * `run` awaits `action()`, then calls `onSuccess(result)` and shows the `success` toast.
 * On failure it shows the server's error message as an error toast instead.
 * It never throws, so event handlers can call it without leaving unhandled rejections.
 * Resolves to the action's result, or `undefined` when it failed.
 */
export function useToastAction() {
  const showToast = useToastStore((s) => s.show);

  return useCallback(
    async (action, { success, onSuccess } = {}) => {
      try {
        const result = await action();
        await onSuccess?.(result);
        if (success) showToast(success);
        return result;
      } catch (err) {
        showToast(extractErrorMessage(err), "error", 5000);
        return undefined;
      }
    },
    [showToast]
  );
}
