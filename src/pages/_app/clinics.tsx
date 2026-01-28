import { useState } from 'react';

import { format } from 'date-fns';
import { useTranslation } from 'react-i18next';
import { toast } from 'sonner';
import { Pencil, Trash, DotsThree } from '@phosphor-icons/react';

import {
  useAdminOrganizations,
  useUpdateOrganization,
  useDeleteOrganization,
  type AdminOrganization
} from '@/api/admin';
import { PageLayout } from '@/components/common/page-layout';
import { Pagination } from '@/components/pages/_app/shared';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Menu, MenuItem, MenuTrigger, MenuPopup } from '@/components/ui/menu';
import {
  Table,
  TableHeader,
  TableBody,
  TableHead,
  TableRow,
  TableCell
} from '@/components/ui/table';

export function ClinicsPage() {
  const { t } = useTranslation();
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const [editClinic, setEditClinic] = useState<AdminOrganization | null>(null);
  const [deleteClinic, setDeleteClinic] = useState<AdminOrganization | null>(null);
  const [editName, setEditName] = useState('');
  const [confirmName, setConfirmName] = useState('');

  const { data } = useAdminOrganizations({
    page: 1,
    limit: 1000
  });
  const updateOrganization = useUpdateOrganization();
  const deleteOrganization = useDeleteOrganization();

  const handleEdit = (clinic: AdminOrganization) => {
    setEditClinic(clinic);
    setEditName(clinic.name);
  };

  const handleSaveEdit = async () => {
    if (!editClinic) return;
    try {
      await updateOrganization.mutateAsync({ id: editClinic.id, data: { name: editName } });
      toast.success(t('clinics.clinicUpdated'));
      setEditClinic(null);
    } catch (error) {
      toast.error((error as Error).message);
    }
  };

  const handleDelete = async () => {
    if (!deleteClinic) return;
    try {
      await deleteOrganization.mutateAsync(deleteClinic.id);
      toast.success(t('clinics.clinicDeleted'));
      setDeleteClinic(null);
      setConfirmName('');
    } catch (error) {
      toast.error((error as Error).message);
    }
  };

  const getStatusBadge = (status: string | null) => {
    if (!status) return <Badge variant="secondary">None</Badge>;
    switch (status) {
      case 'active':
        return <Badge variant="default">Active</Badge>;
      case 'trialing':
        return <Badge className="bg-purple text-purple-foreground">Trial</Badge>;
      case 'past_due':
        return <Badge variant="destructive">Past Due</Badge>;
      case 'canceled':
        return <Badge variant="secondary">Canceled</Badge>;
      default:
        return <Badge variant="secondary">{status}</Badge>;
    }
  };

  return (
    <PageLayout>
      <div className="flex flex-col gap-6 p-6">
        <div className="flex items-center justify-end">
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
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>{t('clinics.name')}</TableHead>
                  <TableHead>{t('clinics.slug')}</TableHead>
                  <TableHead>{t('clinics.members')}</TableHead>
                  <TableHead>{t('clinics.patients')}</TableHead>
                  <TableHead>{t('clinics.subscription')}</TableHead>
                  <TableHead>{t('clinics.createdAt')}</TableHead>
                  <TableHead className="w-12">{t('common.actions')}</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {data?.data.map((clinic) => (
                  <TableRow key={clinic.id}>
                    <TableCell className="font-medium">{clinic.name}</TableCell>
                    <TableCell className="text-text-secondary">{clinic.slug}</TableCell>
                    <TableCell>{clinic.membersCount}</TableCell>
                    <TableCell>{clinic.patientsCount}</TableCell>
                    <TableCell>
                      <div className="flex flex-col gap-1">
                        {clinic.subscriptionPlan && (
                          <span className="text-xs capitalize">{clinic.subscriptionPlan}</span>
                        )}
                        {getStatusBadge(clinic.subscriptionStatus)}
                      </div>
                    </TableCell>
                    <TableCell>
                      {format(new Date(clinic.createdAt), 'MMM d, yyyy')}
                    </TableCell>
                    <TableCell>
                      <Menu>
                        <MenuTrigger render={<Button variant="ghost" size="sm" />}>
                          <DotsThree size={20} />
                        </MenuTrigger>
                        <MenuPopup>
                          <MenuItem onSelect={() => handleEdit(clinic)}>
                            <Pencil size={16} className="me-2" />
                            {t('clinics.editClinic')}
                          </MenuItem>
                          <MenuItem
                            onSelect={() => setDeleteClinic(clinic)}
                            className="text-error"
                          >
                            <Trash size={16} className="me-2" />
                            {t('clinics.deleteClinic')}
                          </MenuItem>
                        </MenuPopup>
                      </Menu>
                    </TableCell>
                  </TableRow>
                ))}
                {(!data?.data || data.data.length === 0) && (
                  <TableRow>
                    <TableCell colSpan={7} className="text-center text-text-secondary">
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
          </CardContent>
        </Card>
        <Dialog open={!!editClinic} onOpenChange={() => setEditClinic(null)}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>{t('clinics.editClinic')}</DialogTitle>
            </DialogHeader>
            <div className="flex flex-col gap-4 py-4">
              <div className="flex flex-col gap-2">
                <Label htmlFor="name">{t('clinics.name')}</Label>
                <Input
                  id="name"
                  value={editName}
                  onChange={(e) => setEditName(e.target.value)}
                />
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setEditClinic(null)}>
                {t('common.cancel')}
              </Button>
              <Button onClick={handleSaveEdit} disabled={updateOrganization.isPending}>
                {t('common.save')}
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
        <Dialog open={!!deleteClinic} onOpenChange={() => {
          setDeleteClinic(null);
          setConfirmName('');
        }}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>{t('clinics.deleteConfirmTitle')}</DialogTitle>
              <DialogDescription className="text-error">
                {t('clinics.deleteConfirmMessage')}
              </DialogDescription>
            </DialogHeader>
            <div className="flex flex-col gap-4 py-4">
              <div className="flex flex-col gap-2">
                <Label htmlFor="confirm">
                  Type <strong>{deleteClinic?.name}</strong> to confirm
                </Label>
                <Input
                  id="confirm"
                  value={confirmName}
                  onChange={(e) => setConfirmName(e.target.value)}
                  placeholder={deleteClinic?.name}
                />
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => {
                setDeleteClinic(null);
                setConfirmName('');
              }}>
                {t('common.cancel')}
              </Button>
              <Button
                variant="destructive"
                onClick={handleDelete}
                disabled={deleteOrganization.isPending || confirmName !== deleteClinic?.name}
              >
                {t('common.delete')}
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>
    </PageLayout>
  );
}
