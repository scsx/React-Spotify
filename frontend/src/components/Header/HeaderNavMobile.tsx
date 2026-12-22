import { NavLink } from 'react-router-dom'

import { HEADER_NAV_ITEMS } from './headerNavItems'

const HeaderNavMobile = (): JSX.Element => {
  const smLinkClasses = 'flex w-full items-center py-2 text-lg font-semibold'

  return (
    <>
      <NavLink to="/" end className={smLinkClasses}>
        Artists
      </NavLink>
      <NavLink to={HEADER_NAV_ITEMS.playlists.to} className={smLinkClasses}>
        {HEADER_NAV_ITEMS.playlists.label}
      </NavLink>
      <NavLink to={HEADER_NAV_ITEMS.genres.to} className={smLinkClasses}>
        {HEADER_NAV_ITEMS.genres.label}
      </NavLink>
      <a className="flex w-full items-center py-2 text-lg font-semibold" href="#">
        User
      </a>
      <NavLink to="/user" className={smLinkClasses}>
        User
      </NavLink>
    </>
  )
}

export default HeaderNavMobile
