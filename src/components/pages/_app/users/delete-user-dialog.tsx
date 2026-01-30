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

interface DeleteUserDialogProps {
  users: UsersHook;
}

export function DeleteUserDialog(props: DeleteUserDialogProps) {
  const { t } = useTranslation();
  const users = props.users;

  return (
    <AlertDialog open={users.deleteDialogOpen} onOpenChange={(open) => !open && users.closeDeleteDialog()}>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>
            {t('usersPage.deleteDialog.title' as never)}
          </AlertDialogTitle>
          <AlertDialogDescription>
            {t('usersPage.deleteDialog.description' as never, {
              name: users.selectedUser?.name ?? ''
            })}
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel disabled={users.isDeleting}>
            {t('common.cancel' as never)}
          </AlertDialogCancel>
          <AlertDialogAction
            variant="destructive"
            onClick={users.handleDeleteUser}
            disabled={users.isDeleting}
          >
            {users.isDeleting
              ? t('common.deleting' as never)
              : t('common.delete' as never)}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
