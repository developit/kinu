import 'preact';

/** Kinu's extra attributes, augmented onto whichever interface the installed Preact uses. */
interface KinuAttributes {
  command?: Signalish<string | null | undefined>;
  commandfor?: Signalish<string | null | undefined>;
  commandFor?: Signalish<string | null | undefined>;
  closedby?: Signalish<'any' | 'closerequest' | 'none' | null | undefined>;
  interestfor?: Signalish<string | null | undefined>;
  k?: Signalish<string | undefined>;
}

declare module 'preact' {
  // Preact 11 declares DOM attribute interfaces at the module top level...
  interface HTMLAttributes<RefType extends EventTarget = EventTarget> extends KinuAttributes {}
  // ...Preact 10 declares them under JSX.
  namespace JSX {
    interface HTMLAttributes<RefType extends EventTarget = EventTarget> extends KinuAttributes {}
  }
}
