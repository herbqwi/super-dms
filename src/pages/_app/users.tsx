import { useState } from 'react';

import { useTranslation } from 'react-i18next';
import { format } from 'date-fns';
import { toast } from 'sonner';
import { Pencil, Trash, Shield, ShieldSlash, DotsThree } from '@phosphor-icons/react';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle
} from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { Menu, MenuItem, MenuTrigger, MenuPopup } from '@/components/ui/menu';
import {
  useAdminUsers,
  useUpdateUser,
  useDeleteUser,
  useGrantSuperAdmin,
  useRevokeSuperAdmin,
  type AdminUser
} from '@/api/admin';
import { Pagination } from '@/components/pages/_app/shared/pagination';

export function UsersPage() {
  const { t } = useTranslation();
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState('');
  const [editUser, setEditUser] = useState<AdminUser | null>(null);
  const [deleteUser, setDeleteUser] = useState<AdminUser | null>(null);
  const [editName, setEditName] = useState('');

  const { data, isLoading } = useAdminUsers({ page, limit: 10, search: search || undefined });
  const updateUser = useUpdateUser();
  const deleteUserMutation = useDeleteUser();
  const grantSuperAdmin = useGrantSuperAdmin();
  const revokeSuperAdmin = useRevokeSuperAdmin();

  const handleEdit = (user: AdminUser) => {
    setEditUser(user);
    setEditName(user.name);
  };

  const handleSaveEdit = async () => {
    if (!editUser) return;
    try {
      await updateUser.mutateAsync({ id: editUser.id, data: { name: editName } });
      toast.success(t('users.userUpdated'));
      setEditUser(null);
    } catch (error) {
      toast.error((error as Error).message);
    }
  };

  const handleDelete = async () => {
    if (!deleteUser) return;
    try {
      await deleteUserMutation.mutateAsync(deleteUser.id);
      toast.success(t('users.userDeleted'));
      setDeleteUser(null);
    } catch (error) {
      toast.error((error as Error).message);
    }
  };

  const handleToggleSuperAdmin = async (user: AdminUser) => {
    try {
      if (user.isSuperAdmin) {
        await revokeSuperAdmin.mutateAsync(user.id);
        toast.success(t('users.superAdminRevoked'));
      } else {
        await grantSuperAdmin.mutateAsync(user.id);
        toast.success(t('users.superAdminGranted'));
      }
    } catch (error) {
      toast.error((error as Error).message);
    }
  };

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">{t('users.title')}</h1>
        <Input
          placeholder={t('common.search')}
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
            setPage(1);
          }}
          className="w-64"
        />
      </div>

      <Card>
        <CardContent className="p-0">
          {isLoading ? (
            <div className="h-96 bg-background-elevated animate-pulse" />
          ) : (
            <>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>{t('users.name')}</TableHead>
                    <TableHead>{t('users.email')}</TableHead>
                    <TableHead>{t('users.role')}</TableHead>
                    <TableHead>{t('users.organizations')}</TableHead>
                    <TableHead>{t('users.createdAt')}</TableHead>
                    <TableHead className="w-12">{t('common.actions')}</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {data?.data.map((user) => (
                    <TableRow key={user.id}>
                      <TableCell className="font-medium">{user.name}</TableCell>
                      <TableCell>{user.email}</TableCell>
                      <TableCell>
                        {user.isSuperAdmin ? (
                          <Badge variant="default">{t('users.superAdmin')}</Badge>
                        ) : (
                          <Badge variant="secondary">{t('users.regularUser')}</Badge>
                        )}
                      </TableCell>
                      <TableCell>{user.organizationsCount}</TableCell>
                      <TableCell>
                        {format(new Date(user.createdAt), 'MMM d, yyyy')}
                      </TableCell>
                      <TableCell>
                        <Menu>
                          <MenuTrigger asChild>
                            <Button variant="ghost" size="sm">
                              <DotsThree size={20} />
                            </Button>
                          </MenuTrigger>
                          <MenuPopup>
                            <MenuItem onSelect={() => handleEdit(user)}>
                              <Pencil size={16} className="mr-2" />
                              {t('users.editUser')}
                            </MenuItem>
                            <MenuItem onSelect={() => handleToggleSuperAdmin(user)}>
                              {user.isSuperAdmin ? (
                                <>
                                  <ShieldSlash size={16} className="mr-2" />
                                  {t('users.revokeSuperAdmin')}
                                </>
                              ) : (
                                <>
                                  <Shield size={16} className="mr-2" />
                                  {t('users.grantSuperAdmin')}
                                </>
                              )}
                            </MenuItem>
                            <MenuItem
                              onSelect={() => setDeleteUser(user)}
                              className="text-error"
                            >
                              <Trash size={16} className="mr-2" />
                              {t('users.deleteUser')}
                            </MenuItem>
                          </MenuPopup>
                        </Menu>
                      </TableCell>
                    </TableRow>
                  ))}
                  {(!data?.data || data.data.length === 0) && (
                    <TableRow>
                      <TableCell colSpan={6} className="text-center text-text-secondary">
                        {t('common.noData')}
                      </TableCell>
                    </TableRow>
                  )}
                </TableBody>
              </Table>
              {data?.meta && (
                <div className="p-4 border-t border-border">
                  <Pagination
                    page={page}
                    totalPages={data.meta.totalPages}
                    onPageChange={setPage}
                  />
                </div>
              )}
            </>
          )}
        </CardContent>
      </Card>

      {/* Edit Dialog */}
      <Dialog open={!!editUser} onOpenChange={() => setEditUser(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{t('users.editUser')}</DialogTitle>
          </DialogHeader>
          <div className="flex flex-col gap-4 py-4">
            <div className="flex flex-col gap-2">
              <Label htmlFor="name">{t('users.name')}</Label>
              <Input
                id="name"
                value={editName}
                onChange={(e) => setEditName(e.target.value)}
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setEditUser(null)}>
              {t('common.cancel')}
            </Button>
            <Button onClick={handleSaveEdit} disabled={updateUser.isPending}>
              {t('common.save')}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Delete Confirmation Dialog */}
      <Dialog open={!!deleteUser} onOpenChange={() => setDeleteUser(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{t('users.deleteConfirmTitle')}</DialogTitle>
            <DialogDescription>{t('users.deleteConfirmMessage')}</DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="outline" onClick={() => setDeleteUser(null)}>
              {t('common.cancel')}
            </Button>
            <Button
              variant="destructive"
              onClick={handleDelete}
              disabled={deleteUserMutation.isPending}
            >
              {t('common.delete')}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
