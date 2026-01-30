import { useTranslation } from 'react-i18next';

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle
} from '@/components/ui/alert-dialog';
import type { UsersHook } from '@/hooks/pages/_app/users';

interface ToggleSuperAdminDialogProps {
  users: UsersHook;
}

export function ToggleSuperAdminDialog(props: ToggleSuperAdminDialogProps) {
  const { t } = useTranslation();
  const users = props.users;

  const isMakingSuperAdmin = !users.selectedUser?.isSuperAdmin;

  return (
    <AlertDialog
      open={users.toggleSuperAdminDialogOpen}
      onOpenChange={(open) => !open && users.closeToggleSuperAdminDialog()}
    >
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>
            {isMakingSuperAdmin
              ? t('usersPage.toggleSuperAdminDialog.makeTitle' as never)
              : t('usersPage.toggleSuperAdminDialog.removeTitle' as never)}
          </AlertDialogTitle>
          <AlertDialogDescription>
            {isMakingSuperAdmin
              ? t('usersPage.toggleSuperAdminDialog.makeDescription' as never, {
                  name: users.selectedUser?.name ?? ''
                })
              : t('usersPage.toggleSuperAdminDialog.removeDescription' as never, {
                  name: users.selectedUser?.name ?? ''
                })}
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel disabled={users.isTogglingSuper}>
            {t('common.cancel' as never)}
          </AlertDialogCancel>
          <AlertDialogAction
            onClick={users.handleToggleSuperAdmin}
            disabled={users.isTogglingSuper}
          >
            {users.isTogglingSuper
              ? t('common.saving' as never)
              : t('common.confirm' as never)}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
