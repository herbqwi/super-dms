import { useMemo, useState, useCallback } from 'react';

import { superAdmin } from '@/api/super-admin';
import type { UserItem } from '@/api/super-admin/types';
import { useTranslation } from 'react-i18next';

export interface UsersHook {
  users: UserItem[];
  isLoading: boolean;
  page: number;
  totalPages: number;
  totalCount: number;
  searchTerm: string;
  handleSearchChange: (value: string) => void;
  goToPreviousPage: () => void;
  goToNextPage: () => void;
  deleteDialogOpen: boolean;
  toggleSuperAdminDialogOpen: boolean;
  selectedUser: UserItem | null;
  openDeleteDialog: (user: UserItem) => void;
  closeDeleteDialog: () => void;
  openToggleSuperAdminDialog: (user: UserItem) => void;
  closeToggleSuperAdminDialog: () => void;
  handleDeleteUser: () => void;
  handleToggleSuperAdmin: () => void;
  isDeleting: boolean;
  isTogglingSuper: boolean;
  t: ReturnType<typeof useTranslation>['t'];
}

export function useUsers(): UsersHook {
  const { t } = useTranslation();
  const [page, setPage] = useState(1);
  const [searchTerm, setSearchTerm] = useState('');
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [toggleSuperAdminDialogOpen, setToggleSuperAdminDialogOpen] = useState(false);
  const [selectedUser, setSelectedUser] = useState<UserItem | null>(null);

  const limit = 15;

  const usersQuery = superAdmin.useGetUsers({
    page,
    limit,
    search: searchTerm.trim() || undefined
  });

  const deleteUserMutation = superAdmin.useDeleteUser({
    onSuccess: () => {
      setDeleteDialogOpen(false);
      setSelectedUser(null);
    }
  });

  const toggleSuperAdminMutation = superAdmin.useToggleSuperAdmin({
    onSuccess: () => {
      setToggleSuperAdminDialogOpen(false);
      setSelectedUser(null);
    }
  });

  const users = useMemo<UserItem[]>(() => {
    return usersQuery.data?.data ?? [];
  }, [usersQuery.data]);

  const totalPages = usersQuery.data?.pagination.totalPages ?? 1;
  const totalCount = usersQuery.data?.pagination.total ?? 0;

  const handleSearchChange = useCallback((value: string) => {
    setSearchTerm(value);
    setPage(1);
  }, []);

  const goToPreviousPage = useCallback(() => {
    setPage((current) => Math.max(1, current - 1));
  }, []);

  const goToNextPage = useCallback(() => {
    setPage((current) => Math.min(totalPages, current + 1));
  }, [totalPages]);

  const openDeleteDialog = useCallback((user: UserItem) => {
    setSelectedUser(user);
    setDeleteDialogOpen(true);
  }, []);

  const closeDeleteDialog = useCallback(() => {
    setDeleteDialogOpen(false);
    setSelectedUser(null);
  }, []);

  const openToggleSuperAdminDialog = useCallback((user: UserItem) => {
    setSelectedUser(user);
    setToggleSuperAdminDialogOpen(true);
  }, []);

  const closeToggleSuperAdminDialog = useCallback(() => {
    setToggleSuperAdminDialogOpen(false);
    setSelectedUser(null);
  }, []);

  const handleDeleteUser = useCallback(() => {
    if (selectedUser) {
      deleteUserMutation.mutate(selectedUser.id);
    }
  }, [selectedUser, deleteUserMutation]);

  const handleToggleSuperAdmin = useCallback(() => {
    if (selectedUser) {
      toggleSuperAdminMutation.mutate(selectedUser.id);
    }
  }, [selectedUser, toggleSuperAdminMutation]);

  return {
    users,
    isLoading: usersQuery.isLoading,
    page,
    totalPages,
    totalCount,
    searchTerm,
    handleSearchChange,
    goToPreviousPage,
    goToNextPage,
    deleteDialogOpen,
    toggleSuperAdminDialogOpen,
    selectedUser,
    openDeleteDialog,
    closeDeleteDialog,
    openToggleSuperAdminDialog,
    closeToggleSuperAdminDialog,
    handleDeleteUser,
    handleToggleSuperAdmin,
    isDeleting: deleteUserMutation.isPending,
    isTogglingSuper: toggleSuperAdminMutation.isPending,
    t
  };
}
