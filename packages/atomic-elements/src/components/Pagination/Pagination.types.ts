export interface PageState {
  /** The current page number (controlled) */
  page: number;
  /** Callback when the page changes */
  onPageChange: (page: number) => void;
  /** The total number of pages. Optionally provide
   * for Pagination.PageList and Pagination.LastPage */
  totalPages?: number;

  /** The size of each page (controlled) */
  pageSize: number;

  /** Callback when the page size changes */
  onPageSizeChange: (pageSize: number) => void;
}

export interface PageProps extends Partial<PageState> {
  /** The default page number (uncontrolled)
   * @default 1
   */
  defaultPage?: number;

  /** The default page size (uncontrolled)
   * @default 10
   */
  defaultPageSize?: number;
}
