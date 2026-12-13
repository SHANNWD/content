export interface CollectionNavigationOptions {
  /** Include each directory's index page as its own child. Defaults to true. */
  indexAsChild?: boolean
}

export interface ContentNavigationItem {
  title: string
  path: string
  stem?: string
  children?: ContentNavigationItem[]
  page?: false

  [key: string]: unknown
}
