import { useCallback, useEffect, useRef, useState } from "react";

import { useTranslation } from "react-i18next";
import { toast } from "sonner";

import { authClient } from "@/lib/auth-client";

export type ProfileHook = ReturnType<typeof useProfile>;

export function useProfile() {
  const { t } = useTranslation();
  const [isIdCopied, setIsIdCopied] = useState(false);
  const copyIdTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const { data: session } = authClient.useSession();
  const user = session?.user;

  const profileData = {
    id: user?.id ?? "",
    name: user?.name ?? "",
    email: user?.email ?? "",
    image: user?.image ?? null,
    emailVerified: user?.emailVerified ?? false,
    createdAt: user?.createdAt ?? null,
  };

  useEffect(() => {
    return () => {
      if (copyIdTimeoutRef.current) {
        clearTimeout(copyIdTimeoutRef.current);
      }
    };
  }, []);

  const handleCopyId = useCallback(() => {
    if (profileData.id) {
      navigator.clipboard.writeText(profileData.id);
      toast.success(t("settings.profile.idCopied"));
      setIsIdCopied(true);
      if (copyIdTimeoutRef.current) {
        clearTimeout(copyIdTimeoutRef.current);
      }
      copyIdTimeoutRef.current = setTimeout(() => {
        setIsIdCopied(false);
      }, 2000);
    }
  }, [profileData.id, t]);

  return {
    profileData,
    isIdCopied,
    handleCopyId,
  };
}
