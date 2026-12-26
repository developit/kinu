import type {ComponentChild} from 'preact';

export type ToastId = number | string;

/**
 * Options for showing a toast.
 */
export interface ToastOptions {
  /**
   * Title content rendered above the toast body.
   */
  title?: ComponentChild;

  /**
   * Icon element rendered alongside the toast.
   */
  icon?: ComponentChild;

  /**
   * Action element rendered with the toast.
   */
  action?: ComponentChild;

  /**
   * Replaces the toast with this id in place and restarts its timer, if it's
   * still showing.
   */
  id?: ToastId;

  /**
   * Duration in milliseconds before auto-dismiss. `Infinity` keeps the toast
   * until you replace or hide it.
   * @default 3000
   */
  duration?: number;
}

/**
 * Internal toast entry shape.
 */
export interface ToastInternal extends ToastOptions {
  /**
   * Unique identifier for the toast entry.
   */
  id: ToastId;

  /**
   * Main toast content.
   */
  content: ComponentChild;
}

/**
 * Toast dispatch API.
 */
export interface ToastApi {
  /**
   * Show a toast with content and optional configuration. Returns its id.
   */
  show: (content: ComponentChild, opts?: ToastOptions) => ToastId;

  /**
   * Dismiss a toast now.
   */
  hide: (id: ToastId) => void;
}
