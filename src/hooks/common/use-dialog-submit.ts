import { useCallback, useEffect } from "react";

import { useDialogsStore } from "@/stores/dialogs";

interface UseDialogSubmitOptions {
  open: boolean;
  onSubmit?: () => void;
  isDisabled?: () => boolean;
}

export function useDialogSubmit(options: UseDialogSubmitOptions) {
  const registerSubmitHandler = useDialogsStore(
    (state) => state.registerSubmitHandler,
  );
  const unregisterSubmitHandler = useDialogsStore(
    (state) => state.unregisterSubmitHandler,
  );

  const handleSubmit = useCallback(() => {
    if (options.isDisabled?.()) {
      return;
    }
    options.onSubmit?.();
  }, [options]);

  useEffect(() => {
    if (!options.open || !options.onSubmit) return;
    registerSubmitHandler(handleSubmit);
    return () => unregisterSubmitHandler(handleSubmit);
  }, [
    options.open,
    options.onSubmit,
    registerSubmitHandler,
    unregisterSubmitHandler,
    handleSubmit,
  ]);
}
