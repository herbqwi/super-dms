export interface DataTableAction {
  label: string;
  icon?: React.ElementType;
  onClick: () => void;
  loading?: boolean;
  disabled?: boolean;
  disabledReason?: string;
  permission?: string;
}

export interface DataTableTab<TData = unknown> {
  label: string;
  value: string;
  filter?: (row: TData) => boolean;
}

export interface DataTableTabsConfig<TData> {
  tabs: DataTableTab<TData>[];
  tabMinWidth?: number;
  tabMaxWidth?: number;
}
