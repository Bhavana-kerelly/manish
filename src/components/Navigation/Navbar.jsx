import { Link, NavLink, useLocation } from 'react-router-dom';
import { ROUTES } from '@utils/routes';

/**
 * Minimal editorial top navigation bar shared across routes.
 * Switches cleanly to espresso/charcoal ink over light surfaces (/work, /lil-moments,
 * and /artsy-studio) while keeping homepage and /about appearance intact.
 */
export function Navbar() {
  const { pathname } = useLocation();
  const isLightSurface =
    pathname === ROUTES.WORK ||
    pathname.startsWith(ROUTES.LIL_MOMENTS) ||
    pathname.startsWith(ROUTES.ARTSY_STUDIO) ||
    pathname === ROUTES.CONTACT;

  const baseTone = isLightSurface
    ? 'text-[#29231f]'
    : 'text-ink/90 [text-shadow:0_1px_16px_rgba(8,8,8,0.55)]';

  const underlineTone = isLightSurface ? 'after:bg-[#29231f]/75' : 'after:bg-ink/75';

  return (
    <header
      className="pointer-events-none fixed inset-x-0 top-0 z-[var(--z-header)]"
      aria-label="Primary"
    >
      <div className="flex w-full items-center justify-between px-[var(--space-gutter)] py-6 tablet:py-8">
        <Link
          to={ROUTES.HOME}
          className={`pointer-events-auto font-sans text-[11px] font-normal tracking-[0.24em] uppercase transition-opacity duration-300 hover:opacity-70 ${baseTone}`}
        >
          MANISH LINGA
        </Link>

        <nav className="pointer-events-auto flex items-center gap-3.5 tablet:gap-7" aria-label="Site navigation">
          <NavLink
            to={ROUTES.WORK}
            className={({ isActive }) =>
              `relative whitespace-nowrap font-sans text-[10px] tablet:text-[11px] font-normal tracking-[0.18em] tablet:tracking-[0.24em] uppercase transition-opacity duration-300 ${baseTone} ${
                isActive
                  ? `opacity-100 after:absolute after:inset-x-0 after:-bottom-1 after:h-px ${underlineTone}`
                  : 'opacity-80 hover:opacity-60'
              }`
            }
          >
            WORK
          </NavLink>

          <NavLink
            to={ROUTES.LIL_MOMENTS}
            className={({ isActive }) =>
              `relative hidden tablet:inline-block whitespace-nowrap font-sans text-[11px] font-normal tracking-[0.24em] uppercase transition-opacity duration-300 ${baseTone} ${
                isActive
                  ? `opacity-100 after:absolute after:inset-x-0 after:-bottom-1 after:h-px ${underlineTone}`
                  : 'opacity-80 hover:opacity-60'
              }`
            }
          >
            LIL MOMENTS
          </NavLink>

          <NavLink
            to={ROUTES.ARTSY_STUDIO}
            className={({ isActive }) =>
              `relative hidden tablet:inline-block whitespace-nowrap font-sans text-[11px] font-normal tracking-[0.24em] uppercase transition-opacity duration-300 ${baseTone} ${
                isActive
                  ? `opacity-100 after:absolute after:inset-x-0 after:-bottom-1 after:h-px ${underlineTone}`
                  : 'opacity-80 hover:opacity-60'
              }`
            }
          >
            ARTSY STUDIO
          </NavLink>

          <NavLink
            to={ROUTES.ABOUT}
            className={({ isActive }) =>
              `relative whitespace-nowrap font-sans text-[10px] tablet:text-[11px] font-normal tracking-[0.18em] tablet:tracking-[0.24em] uppercase transition-opacity duration-300 ${baseTone} ${
                isActive
                  ? `opacity-100 after:absolute after:inset-x-0 after:-bottom-1 after:h-px ${underlineTone}`
                  : 'opacity-80 hover:opacity-60'
              }`
            }
          >
            ABOUT
          </NavLink>

          <NavLink
            to={ROUTES.CONTACT}
            className={({ isActive }) =>
              `relative whitespace-nowrap font-sans text-[10px] tablet:text-[11px] font-normal tracking-[0.18em] tablet:tracking-[0.24em] uppercase transition-opacity duration-300 ${baseTone} ${
                isActive
                  ? `opacity-100 after:absolute after:inset-x-0 after:-bottom-1 after:h-px ${underlineTone}`
                  : 'opacity-80 hover:opacity-60'
              }`
            }
          >
            CONTACT
          </NavLink>

          <button
            type="button"
            aria-label="Menu"
            aria-expanded="false"
            className={`cursor-pointer border-0 bg-transparent p-1 font-sans text-[11px] font-normal tracking-[0.24em] uppercase transition-opacity duration-300 hover:opacity-65 ${baseTone}`}
          >
            MENU
          </button>
        </nav>
      </div>
    </header>
  );
}
