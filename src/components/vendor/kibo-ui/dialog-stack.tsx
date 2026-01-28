import * as React from "react";

interface DialogStackContextValue {
  activeIndex: number;
  isOpen: boolean;
}

export const DialogStackContext = React.createContext<DialogStackContextValue>({
  activeIndex: 0,
  isOpen: true,
});

interface DialogStackContentProps extends React.HTMLAttributes<HTMLDivElement> {
  index?: number;
}

export function DialogStackContent(props: DialogStackContentProps) {
  return (
    <div data-slot="dialog-stack-content" className={props.className}>
      {props.children}
    </div>
  );
}

export function DialogStackHeader(props: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div data-slot="dialog-stack-header" className={props.className}>
      {props.children}
    </div>
  );
}

export function DialogStackFooter(props: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div data-slot="dialog-stack-footer" className={props.className}>
      {props.children}
    </div>
  );
}

export function DialogStackTitle(props: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div data-slot="dialog-stack-title" className={props.className}>
      {props.children}
    </div>
  );
}

export function DialogStackNext(
  props: React.ButtonHTMLAttributes<HTMLButtonElement>,
) {
  return (
    <button type="button" {...props}>
      {props.children}
    </button>
  );
}

export function DialogStackPrevious(
  props: React.ButtonHTMLAttributes<HTMLButtonElement>,
) {
  return (
    <button type="button" {...props}>
      {props.children}
    </button>
  );
}
