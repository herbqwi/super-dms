import { useCallback, useMemo, useRef, useState } from "react";

interface AvatarUploadOptions {
  name: string;
  imageUrl?: string | null;
  disabled?: boolean;
  isUploading?: boolean;
  isDeleting?: boolean;
  onValidate?: (file: File) => string | null;
  onUpload: (file: File, previewUrl: string) => Promise<void>;
  onError?: (error: unknown) => void;
  onDelete?: () => Promise<void> | void;
}

export function useAvatarUpload(options: AvatarUploadOptions) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);

  const currentImage = options.imageUrl ?? null;
  const initials = useMemo(() => {
    if (!options.name) return "";
    const parts = options.name.trim().split(" ");
    return parts
      .slice(0, 2)
      .map((part) => part[0])
      .join("")
      .toUpperCase();
  }, [options.name]);

  const isDisabled =
    options.disabled || options.isUploading || options.isDeleting;

  const handlePickFile = () => {
    if (isDisabled) return;
    inputRef.current?.click();
  };

  const handleKeyDown = (event: React.KeyboardEvent) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      handlePickFile();
    }
  };

  const handleFileChange = async (
    event: React.ChangeEvent<HTMLInputElement>,
  ) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const validationError = options.onValidate?.(file);
    if (validationError) {
      options.onError?.(new Error(validationError));
      return;
    }

    const previewUrl = URL.createObjectURL(file);
    try {
      await options.onUpload(file, previewUrl);
    } catch (error) {
      options.onError?.(error);
    } finally {
      URL.revokeObjectURL(previewUrl);
      if (inputRef.current) {
        inputRef.current.value = "";
      }
    }
  };

  const openDeleteDialog = useCallback(() => {
    if (options.onDelete && !options.isDeleting) {
      setIsDeleteDialogOpen(true);
    }
  }, [options.onDelete, options.isDeleting]);

  const closeDeleteDialog = useCallback(() => {
    setIsDeleteDialogOpen(false);
  }, []);

  const handleConfirmDelete = useCallback(async () => {
    if (!options.onDelete) return;
    try {
      await options.onDelete();
      setIsDeleteDialogOpen(false);
    } catch (error) {
      options.onError?.(error);
    }
  }, [options, options.onDelete, options.onError]);

  return {
    inputRef,
    currentImage,
    initials,
    isDisabled,
    isDeleting: options.isDeleting ?? false,
    isDeleteDialogOpen,
    handlePickFile,
    handleKeyDown,
    handleFileChange,
    openDeleteDialog,
    closeDeleteDialog,
    handleConfirmDelete,
  };
}
