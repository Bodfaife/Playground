declare module 'react' {
  export type ReactNode = any;
  export type JSXElementConstructor<P = any> = (props: P) => any;
  export type FC<P = {}> = (props: P) => any;

  export function useState<T>(initialState: T | (() => T)): [T, (value: T | ((prev: T) => T)) => void];
  export function useMemo<T>(factory: () => T, deps: any[]): T;

  const React: any;
  export default React;
}

declare namespace JSX {
  interface Element extends any {}
  interface IntrinsicElements {
    [elemName: string]: any;
  }
}

declare module '*.css' {
  const content: Record<string, string>;
  export default content;
}
