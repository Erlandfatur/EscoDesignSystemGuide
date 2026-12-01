"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useId,
  useRef,
  useState,
} from "react";
import type { KeyboardEvent as ReactKeyboardEvent, ReactNode, RefObject } from "react";

interface MenuContextValue {
  closeAndFocusTrigger: () => void;
  closeOnly: () => void;
}

const MenuContext = createContext<MenuContextValue | null>(null);

export interface MenuProps {
  /** Accessible menu name (also shown as optional header if `showHeader` is true). */
  label: string;
  showHeader?: boolean;
  align?: "start" | "end";
  /** Render prop receiving ARIA wiring so any Button, IconButton, or StateControl can trigger the menu. */
  renderTrigger: (props: {
    ref: RefObject<HTMLButtonElement | null>;
    expanded: boolean;
    controlsId: string;
    onClick: () => void;
    onKeyDown: (e: ReactKeyboardEvent<HTMLButtonElement>) => void;
  }) => ReactNode;
  children: ReactNode;
  className?: string;
}

function CheckIcon() {
  return (
    <svg className="ic" width="14" height="14" viewBox="0 0 24 24" aria-hidden="true">
      <polyline points="20 6 9 17 4 12" />
    </svg>
  );
}

/**
 * Canonical Esco Anchored Menu.
 * - Full keyboard navigation: ArrowDown, ArrowUp, Home, End, Escape (returns focus to trigger), Tab (closes).
 * - Click outside closes cleanly.
 * - Destructive actions belong last after a MenuSeparator and open a confirmation Dialog.
 */
export function Menu({
  label,
  showHeader = false,
  align = "start",
  renderTrigger,
  children,
  className,
}: MenuProps) {
  const [open, setOpen] = useState(false);
  const [focusTarget, setFocusTarget] = useState<"first" | "last">("first");
  const wrapRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const menuId = useId();

  const closeOnly = useCallback(() => setOpen(false), []);

  const closeAndFocusTrigger = useCallback(() => {
    setOpen(false);
    triggerRef.current?.focus();
  }, []);

  const getItems = useCallback((): HTMLButtonElement[] => {
    if (!panelRef.current) return [];
    return Array.from(
      panelRef.current.querySelectorAll<HTMLButtonElement>(
        'button[role="menuitem"]:not(:disabled), button[role="menuitemradio"]:not(:disabled)'
      )
    );
  }, []);

  useEffect(() => {
    if (!open) return;
    const items = getItems();
    if (items.length === 0) return;

    const checked = items.find((el) => el.getAttribute("aria-checked") === "true");
    if (focusTarget === "last") {
      items[items.length - 1].focus();
    } else if (checked) {
      checked.focus();
    } else {
      items[0].focus();
    }
  }, [open, focusTarget, getItems]);

  useEffect(() => {
    if (!open) return;

    const handlePointerDown = (event: MouseEvent) => {
      if (wrapRef.current && !wrapRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    };

    const handleKeyDown = (event: globalThis.KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        closeAndFocusTrigger();
      }
    };

    document.addEventListener("mousedown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [open, closeAndFocusTrigger]);

  const handleTriggerKeyDown = (event: ReactKeyboardEvent<HTMLButtonElement>) => {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      setFocusTarget("first");
      setOpen(true);
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      setFocusTarget("last");
      setOpen(true);
    }
  };

  const handleMenuKeyDown = (event: ReactKeyboardEvent<HTMLDivElement>) => {
    const items = getItems();
    if (items.length === 0) return;
    const currentIndex = items.findIndex((el) => el === document.activeElement);

    if (event.key === "ArrowDown") {
      event.preventDefault();
      items[(currentIndex + 1) % items.length].focus();
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      items[(currentIndex - 1 + items.length) % items.length].focus();
    } else if (event.key === "Home") {
      event.preventDefault();
      items[0].focus();
    } else if (event.key === "End") {
      event.preventDefault();
      items[items.length - 1].focus();
    } else if (event.key === "Tab") {
      setOpen(false);
    }
  };

  return (
    <div ref={wrapRef} className={["menu-wrap", className ?? ""].filter(Boolean).join(" ")}>
      {renderTrigger({
        ref: triggerRef,
        expanded: open,
        controlsId: menuId,
        onClick: () => {
          setFocusTarget("first");
          setOpen((prev) => !prev);
        },
        onKeyDown: handleTriggerKeyDown,
      })}

      {open && (
        <MenuContext.Provider value={{ closeAndFocusTrigger, closeOnly }}>
          <div
            ref={panelRef}
            id={menuId}
            role="menu"
            aria-label={label}
            className={["mgmt-menu", align === "end" ? "align-end" : ""].filter(Boolean).join(" ")}
            onKeyDown={handleMenuKeyDown}
          >
            {showHeader && (
              <div className="mgmt-h" aria-hidden="true">
                {label}
              </div>
            )}
            {children}
          </div>
        </MenuContext.Provider>
      )}
    </div>
  );
}

export interface MenuItemProps {
  onSelect: () => void;
  danger?: boolean;
  /** When boolean, renders as role="menuitemradio" with aria-checked and trailing check icon. */
  checked?: boolean;
  icon?: ReactNode;
  disabled?: boolean;
  children: ReactNode;
}

export function MenuItem({
  onSelect,
  danger = false,
  checked,
  icon,
  disabled = false,
  children,
}: MenuItemProps) {
  const ctx = useContext(MenuContext);
  const isRadio = typeof checked === "boolean";

  const classes = [
    danger ? "danger" : "",
    isRadio && checked ? "on" : "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <button
      type="button"
      role={isRadio ? "menuitemradio" : "menuitem"}
      aria-checked={isRadio ? checked : undefined}
      tabIndex={-1}
      disabled={disabled}
      className={classes || undefined}
      onClick={() => {
        ctx?.closeOnly();
        onSelect();
      }}
    >
      {icon}
      <span>{children}</span>
      {isRadio && checked && (
        <span className="menu-check" aria-hidden="true">
          <CheckIcon />
        </span>
      )}
    </button>
  );
}

export function MenuSeparator() {
  return <div className="mgmt-div" role="separator" />;
}
