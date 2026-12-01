"use client";

import { useEffect } from "react";
import type { ReactNode } from "react";

export interface AppNavbarProps {
  brand: ReactNode;
  unread?: number;
  searchValue?: string;
  searchPlaceholder?: string;
  onMenu?: () => void;
  onSearch?: (query: string) => void;
  onNotifications?: () => void;
  className?: string;
}

export interface SidebarUser {
  initials: string;
  name: string;
  role: string;
}

export interface SidebarNavItem {
  id: string;
  label: string;
  icon: ReactNode;
  href: string;
}

export interface SidebarNavGroup {
  group: string;
  items: readonly SidebarNavItem[];
}

export interface SidebarProps {
  user: SidebarUser;
  nav: readonly SidebarNavGroup[];
  current: string;
  collapsed?: boolean;
  onCollapsedChange?: (collapsed: boolean) => void;
  mobileOpen?: boolean;
  onMobileClose?: () => void;
  onUserClick?: () => void;
  footer?: { title: string; subtitle?: string };
  className?: string;
}

export interface PageHeaderProps {
  title: string;
  breadcrumb?: ReactNode;
  /** Entity scope selector placed just before the single primary action. */
  scope?: ReactNode;
  /** Strictly ONE filled primary button (omit if the page has no primary CTA). */
  action?: ReactNode;
  className?: string;
}

function MenuIcon() {
  return (
    <svg className="ic" width="20" height="20" viewBox="0 0 24 24" aria-hidden="true">
      <line x1="4" y1="6" x2="20" y2="6" />
      <line x1="4" y1="12" x2="20" y2="12" />
      <line x1="4" y1="18" x2="20" y2="18" />
    </svg>
  );
}

function SearchIcon() {
  return (
    <svg className="ic" width="16" height="16" viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="11" cy="11" r="8" />
      <line x1="21" y1="21" x2="16.65" y2="16.65" />
    </svg>
  );
}

function BellIcon() {
  return (
    <svg className="ic" width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
      <path d="M13.73 21a2 2 0 0 1-3.46 0" />
    </svg>
  );
}

function ChevronDownIcon() {
  return (
    <svg className="ic" width="14" height="14" viewBox="0 0 24 24" aria-hidden="true">
      <path d="m6 9 6 6 6-6" />
    </svg>
  );
}

function CollapseIcon({ collapsed }: { collapsed: boolean }) {
  return (
    <svg className="ic" width="16" height="16" viewBox="0 0 24 24" aria-hidden="true">
      {collapsed ? <path d="m9 18 6-6-6-6" /> : <path d="m15 18-6-6 6-6" />}
    </svg>
  );
}

/**
 * Canonical Esco 64px global navbar.
 * Holds brand on the left, global search and notifications bell on the right.
 * User identity belongs in the Sidebar, never in the navbar.
 */
export function AppNavbar({
  brand,
  unread = 0,
  searchValue,
  searchPlaceholder = "Search everything…",
  onMenu,
  onSearch,
  onNotifications,
  className,
}: AppNavbarProps) {
  const badgeText = unread > 99 ? "99+" : String(unread);
  const bellLabel =
    unread > 0 ? `Notifications — ${unread} unread` : "Notifications";

  return (
    <header className={["navbar", className ?? ""].filter(Boolean).join(" ")}>
      {onMenu && (
        <button
          type="button"
          className="nb-menu-btn"
          aria-label="Toggle menu"
          title="Toggle menu"
          onClick={onMenu}
        >
          <MenuIcon />
        </button>
      )}
      <div className="nb-brand">{brand}</div>
      {onSearch && (
        <div className="nb-search">
          <SearchIcon />
          <input
            type="search"
            value={searchValue}
            placeholder={searchPlaceholder}
            aria-label="Search across the whole application"
            onChange={(e) => onSearch(e.target.value)}
          />
        </div>
      )}
      {onNotifications && (
        <div className="nb-right">
          <button
            type="button"
            className="tb-bell"
            aria-label={bellLabel}
            title={bellLabel}
            onClick={onNotifications}
          >
            {unread > 0 && (
              <span className="bell-badge" aria-hidden="true">
                {badgeText}
              </span>
            )}
            <BellIcon />
          </button>
        </div>
      )}
    </header>
  );
}

/**
 * Canonical Esco navy sidebar (240px desktop, 72px collapsed, 260px drawer below 900px).
 * Uses real <button> / <a href>, aria-current="page", and a high-contrast white focus ring on navy.
 */
export function Sidebar({
  user,
  nav,
  current,
  collapsed = false,
  onCollapsedChange,
  mobileOpen = false,
  onMobileClose,
  onUserClick,
  footer,
  className,
}: SidebarProps) {
  useEffect(() => {
    if (!mobileOpen || !onMobileClose) return;
    const handleKey = (event: globalThis.KeyboardEvent) => {
      if (event.key === "Escape") onMobileClose();
    };
    document.addEventListener("keydown", handleKey);
    return () => document.removeEventListener("keydown", handleKey);
  }, [mobileOpen, onMobileClose]);

  const asideClasses = [
    "sidebar",
    collapsed && !mobileOpen ? "collapsed" : "",
    mobileOpen ? "mobile-open" : "",
    className ?? "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <>
      {mobileOpen && onMobileClose && (
        <button
          type="button"
          className="sidebar-overlay"
          aria-label="Close navigation menu"
          title="Close navigation menu"
          onClick={onMobileClose}
        />
      )}
      <aside className={asideClasses}>
        <button
          type="button"
          className="sidebar-user"
          aria-label={`Account: ${user.name}, ${user.role}`}
          onClick={onUserClick}
        >
          <span className="av" aria-hidden="true">
            {user.initials}
          </span>
          <span className="profile-txt">
            <span className="un">{user.name}</span>
            <span className="ur">{user.role}</span>
          </span>
          <span className="profile-chev" aria-hidden="true">
            <ChevronDownIcon />
          </span>
        </button>

        <nav className="nav" aria-label="Main navigation">
          {nav.map((section) => (
            <div key={section.group}>
              <div className="nav-group">{section.group}</div>
              {section.items.map((item) => {
                const isActive = item.id === current;
                return (
                  <a
                    key={item.id}
                    href={item.href}
                    className={["nav-item", isActive ? "active" : ""].filter(Boolean).join(" ")}
                    title={item.label}
                    aria-current={isActive ? "page" : undefined}
                    onClick={mobileOpen ? onMobileClose : undefined}
                  >
                    {item.icon}
                    <span>{item.label}</span>
                  </a>
                );
              })}
            </div>
          ))}
        </nav>

        {onCollapsedChange && (
          <button
            type="button"
            className="sidebar-collapse-btn"
            aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
            title={collapsed ? "Expand sidebar" : "Collapse sidebar"}
            aria-expanded={!collapsed}
            onClick={() => onCollapsedChange(!collapsed)}
          >
            <CollapseIcon collapsed={collapsed} />
          </button>
        )}

        {footer && (
          <div className="sidebar-footer">
            <div className="sf-title">{footer.title}</div>
            {footer.subtitle && <div className="sf-sub">{footer.subtitle}</div>}
          </div>
        )}
      </aside>
    </>
  );
}

/**
 * Canonical Esco 56px page header (.topbar).
 * One <h1> per page, optional Breadcrumb trail, optional entity scope, and at most one primary button.
 */
export function PageHeader({
  title,
  breadcrumb,
  scope,
  action,
  className,
}: PageHeaderProps) {
  return (
    <header className={["topbar", className ?? ""].filter(Boolean).join(" ")}>
      <div className="bd-title">
        <h1>{title}</h1>
        {breadcrumb}
      </div>
      {(scope || action) && (
        <div className="topbar-right">
          {scope}
          {action}
        </div>
      )}
    </header>
  );
}

