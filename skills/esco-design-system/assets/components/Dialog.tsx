"use client";

import { useEffect, useId, useRef } from "react";
import type { MouseEvent, ReactNode, RefObject } from "react";
import { IconButton } from "./Button";

export type DialogSize = "default" | "wide" | "xl";

export interface DialogProps {
  open: boolean;
  onClose: () => void;
  /** Single concise title — never add a subtitle under the dialog title. */
  title: string;
  icon?: ReactNode;
  tone?: "default" | "danger";
  size?: DialogSize;
  /** Optional fallback focus target if the trigger unmounts while open. */
  returnFocusTo?: RefObject<HTMLElement | null>;
  children: ReactNode;
  footer: ReactNode;
}

function CloseIcon() {
  return (
    <svg className="ic" width="16" height="16" viewBox="0 0 24 24" aria-hidden="true">
      <line x1="18" y1="6" x2="6" y2="18" />
      <line x1="6" y1="6" x2="18" y2="18" />
    </svg>
  );
}

/**
 * Canonical Esco Dialog built on native <dialog> + showModal().
 * - Traps focus natively and renders backdrop over --scrim.
 * - Captures trigger activeElement before open and restores focus on close.
 * - Never nest a dialog inside another dialog.
 */
export function Dialog({
  open,
  onClose,
  title,
  icon,
  tone = "default",
  size = "default",
  returnFocusTo,
  children,
  footer,
}: DialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const triggerRef = useRef<HTMLElement | null>(null);
  const pointerDownOnBackdrop = useRef(false);
  const titleId = useId();

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (open && !dialog.open) {
      triggerRef.current =
        document.activeElement instanceof HTMLElement ? document.activeElement : null;
      dialog.showModal();
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  const restoreFocus = () => {
    const target =
      triggerRef.current && triggerRef.current.isConnected
        ? triggerRef.current
        : returnFocusTo?.current ?? null;
    target?.focus();
    triggerRef.current = null;
  };

  const handleClose = () => {
    restoreFocus();
    onClose();
  };

  const handleMouseDown = (event: MouseEvent<HTMLDialogElement>) => {
    pointerDownOnBackdrop.current = event.target === dialogRef.current;
  };

  const handleClick = (event: MouseEvent<HTMLDialogElement>) => {
    if (pointerDownOnBackdrop.current && event.target === dialogRef.current) {
      dialogRef.current?.close();
    }
    pointerDownOnBackdrop.current = false;
  };

  const dialogClasses = ["modal", size !== "default" ? size : ""].filter(Boolean).join(" ");
  const headerClasses = ["mh", tone === "danger" ? "state-danger" : ""].filter(Boolean).join(" ");

  return (
    <dialog
      ref={dialogRef}
      className={dialogClasses}
      aria-modal="true"
      aria-labelledby={titleId}
      onClose={handleClose}
      onMouseDown={handleMouseDown}
      onClick={handleClick}
    >
      <header className={headerClasses}>
        {icon && (
          <span className="mh-tile" aria-hidden="true">
            {icon}
          </span>
        )}
        <h2 id={titleId} className="mh-title">
          {title}
        </h2>
        <IconButton
          label="Close dialog"
          size="sm"
          bordered
          icon={<CloseIcon />}
          onClick={() => dialogRef.current?.close()}
        />
      </header>
      <div className="mb">{children}</div>
      <footer className="mf">{footer}</footer>
    </dialog>
  );
}

