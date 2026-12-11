import { NavLink, Outlet } from 'react-router'

export const DashboardLayout = () => {
  return (
    <section className="flex h-full w-full flex-col">
      <header className="flex w-full flex-row items-center justify-between border-b px-6 py-4 shadow-lg">
        <p className="text-heading-h5 font-bold text-text-primary-default">
          Web Boilerplate
        </p>

        <nav
          aria-label="Dashboard"
          className="flex flex-row items-center justify-center gap-2">
          {/* Relative to this layout parent so `/` and `/dashboard` aliases stay in one tree */}
          <NavLink
            to="."
            end>
            Dashboard
          </NavLink>
          <NavLink to="admin">Admin</NavLink>
        </nav>
      </header>

      <div className="flex-1">
        <Outlet />
      </div>
    </section>
  )
}
