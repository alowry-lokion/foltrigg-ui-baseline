import { ReactNode } from "react";

/**
 * Base interface for all table data
 */
export interface TableData {
  id: string;
  [key: string]: unknown;
}

/**
 * Base entity interface with common timestamps
 */
export interface BaseEntity extends TableData {
  createdAt?: Date;
  updatedAt?: Date;
}

/**
 * Column definition for DataTable component
 */
export interface TableColumn<T extends TableData> {
  key: keyof T;
  header: string;
  render?: (value: T[keyof T], row: T) => ReactNode;
  className?: string;
  sortable?: boolean;
}

/**
 * Action definition for table rows
 */
export interface TableAction<T extends TableData> {
  label: string;
  onClick: (row: T) => void;
  variant?: "default" | "destructive";
  icon?: ReactNode;
  disabled?: (row: T) => boolean;
}

/**
 * Pagination state
 */
export interface PaginationState {
  page: number;
  pageSize: number;
  total: number;
}

/**
 * Sort configuration
 */
export interface SortConfig<T extends TableData> {
  key: keyof T;
  direction: "asc" | "desc";
}

/**
 * Filter configuration
 */
export interface FilterConfig {
  key: string;
  value: unknown;
  operator?: "equals" | "contains" | "startsWith" | "gt" | "lt";
}

/**
 * Table state interface
 */
export interface TableState<T extends TableData> {
  data: T[];
  pagination?: PaginationState;
  sorting?: SortConfig<T>;
  filters?: FilterConfig[];
  loading?: boolean;
  error?: string;
}