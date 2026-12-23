import { ReactNode } from 'react'

import Text from '@/components/shared/Text'

type PageHeaderProps = {
  title: string
  right?: ReactNode
  breadcrumbs?: ReactNode
  breadcrumbsPosition?: 'top' | 'right'
}

const PageHeader = ({
  title,
  right,
  breadcrumbs,
  breadcrumbsPosition = 'top',
}: PageHeaderProps) => {
  return (
    <header className="mb-8">
      {breadcrumbs && breadcrumbsPosition === 'top' && (
        <nav aria-label="Breadcrumb" className="mb-3 text-sm text-muted-foreground">
          {breadcrumbs}
        </nav>
      )}

      <div className="flex flex-wrap items-baseline justify-between gap-4">
        <Text as="h1" variant="h1" className="min-w-0 break-words">
          {title}
        </Text>

        {(right || (breadcrumbs && breadcrumbsPosition === 'right')) && (
          <div className="ml-auto flex max-w-full flex-wrap items-center justify-end gap-4">
            {breadcrumbs && breadcrumbsPosition === 'right' && (
              <nav aria-label="Breadcrumb" className="text-sm text-muted-foreground">
                {breadcrumbs}
              </nav>
            )}

            {right}
          </div>
        )}
      </div>
    </header>
  )
}

export default PageHeader