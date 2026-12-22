import { NavLink } from 'react-router-dom'

import { NavigationMenuItem } from '@/components/ui/navigation-menu'

import { HEADER_NAV_ITEMS } from './headerNavItems'

type TNavLinkClassNameFn = (props: { isActive: boolean }) => string

const navItems = Object.values(HEADER_NAV_ITEMS)

const HeaderNav = (): JSX.Element => {
  const linkClasses: TNavLinkClassNameFn = ({ isActive }) => {
    return (
      'group inline-flex w-max items-center justify-center rounded-sm px-4 py-1 text-sm transition-colors ' +
      (isActive
        ? // Active
          'bg-primary text-white hover:bg-primary/90 dark:bg-primary dark:text-white dark:hover:bg-primary/90'
        : // Inactive
          'bg-transparent text-gray-900 hover:bg-primary hover:text-white dark:bg-transparent dark:text-gray-50 dark:hover:bg-primary dark:hover:text-white')
    )
  }

  return (
    <>
      {navItems.map((item) => (
        <NavigationMenuItem key={item.to}>
          <NavLink to={item.to} className={linkClasses}>
            {item.label}
          </NavLink>
        </NavigationMenuItem>
      ))}
    </>
  )
}

export default HeaderNav
