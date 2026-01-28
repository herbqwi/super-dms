import { useTranslation } from 'react-i18next';

import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';

interface ProfileAvatarProps {
  image: string | null;
  name: string;
}

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/);
  if (parts.length === 0 || !parts[0]) return '?';
  if (parts.length === 1) return parts[0].charAt(0).toUpperCase();
  const firstPart = parts[0];
  const lastPart = parts[parts.length - 1];
  if (!firstPart || !lastPart) return '?';
  return (firstPart.charAt(0) + lastPart.charAt(0)).toUpperCase();
}

export function ProfileAvatar(props: ProfileAvatarProps) {
  const { t } = useTranslation();
  return (
    <div className="flex items-center gap-x-3 md:gap-x-4 py-2.5 md:py-4 border-b border-border-default">
      <Avatar className="size-12 md:size-16">
        {props.image && <AvatarImage src={props.image} alt={props.name} />}
        <AvatarFallback className="text-lg md:text-xl font-semibold text-primary">
          {getInitials(props.name)}
        </AvatarFallback>
      </Avatar>
      <div className="flex flex-col">
        <span className="text-sm md:text-base font-medium text-text-primary">
          {props.name || t('settings.profile.noName')}
        </span>
        <span className="text-xs md:text-sm text-text-secondary">
          {t('settings.profile.roles.superAdmin')}
        </span>
      </div>
    </div>
  );
}
