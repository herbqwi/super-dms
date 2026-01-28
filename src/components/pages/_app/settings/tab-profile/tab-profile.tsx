import { CheckCircleIcon, ShieldCheckIcon } from '@phosphor-icons/react';
import { useTranslation } from 'react-i18next';

import { ProfileAvatar } from './profile-avatar';
import { ProfileRow } from './profile-row';
import { useProfile } from '@/hooks/pages/_app/settings/profile';

export function TabProfile() {
  const { t } = useTranslation();
  const profile = useProfile();
  return (
    <div className="flex flex-col">
      <ProfileAvatar
        image={profile.profileData.image}
        name={profile.profileData.name}
      />
      <ProfileRow
        label={t('settings.profile.fullName')}
        value={profile.profileData.name || '-'}
      />
      <ProfileRow
        label={t('settings.profile.userId')}
        value={
          <span className="font-mono text-xs bg-background-surface px-2 py-1 rounded">
            {profile.profileData.id.slice(0, 8)}...
            {profile.profileData.id.slice(-4)}
          </span>
        }
        action={{
          label: profile.isIdCopied
            ? t('settings.profile.copied')
            : t('settings.profile.copy'),
          onClick: profile.handleCopyId
        }}
      />
      <ProfileRow
        label={t('settings.profile.email')}
        value={
          <div className="flex items-center gap-x-2">
            <span>{profile.profileData.email}</span>
            {profile.profileData.emailVerified && (
              <CheckCircleIcon className="size-4 text-success" weight="fill" />
            )}
          </div>
        }
      />
      <ProfileRow
        label={t('settings.profile.role')}
        value={
          <div className="flex items-center gap-x-2">
            <ShieldCheckIcon className="size-4 text-primary" weight="duotone" />
            <span className="capitalize">
              {t('settings.profile.roles.superAdmin')}
            </span>
          </div>
        }
      />
    </div>
  );
}
