declare namespace JSX {
  interface IntrinsicElements {
    [elemName: string]: any;
  }
}

declare module "*.css" {
  const content: { [className: string]: string };
  export default content;
}

declare module "path" {
  const path: any;
  export default path;
}

declare module "react" {
  export type ReactNode = any;
  export type ReactElement = any;
  export type JSXElementConstructor<P> = any;
  export interface Attributes {
    key?: string | number;
  }
  export interface ClassAttributes<T> extends Attributes {
    ref?: any;
  }
  export interface PropsWithChildren<P = {}> extends P {
    children?: ReactNode;
  }
  export type ComponentType<P = {}> = (props: any) => ReactElement | null;
  export type FC<P = {}> = (props: any) => ReactElement | null;
  export function createElement(
    type: any,
    props?: any,
    ...children: any[]
  ): ReactElement;
  export const Fragment: any;
  export function useEffect(effect: () => any, deps?: any[]): void;
  export function useState<S>(
    initial: S | (() => S)
  ): [S, (value: S | ((prev: S) => S)) => void];
  export function useRef<T>(initial?: T | null): { current: T };
  export function useCallback<T extends (...args: any[]) => any>(
    callback: T,
    deps: any[]
  ): T;
  export function useMemo<T>(factory: () => T, deps: any[]): T;
  export function useId(): string;
  export const Children: any;
  export type KeyboardEvent<T = any> = any;
  export type ChangeEvent<T = any> = any;
  export type MouseEvent<T = any> = any;
  export type FormEvent<T = any> = any;
  const React: any;
  export default React;
}

declare module "react-dom" {
  const ReactDOM: any;
  export default ReactDOM;
}

declare module "react-i18next" {
  import type { ReactNode } from "react";

  export function useTranslation(ns?: string | string[]): {
    t: (key: string, options?: any) => string;
    i18n: {
      language: string;
      changeLanguage: (language: string) => Promise<void>;
      dir?: (lng?: string) => "ltr" | "rtl";
    };
  };

  export const I18nextProvider: any;
  export const initReactI18next: any;
}

declare module "i18next" {
  const i18n: any;
  export default i18n;
}

declare module "@tanstack/react-query" {
  export class QueryClient {
    constructor(options?: any);
  }
  export function QueryClientProvider(props: {
    client: QueryClient;
    children: any;
  }): any;
}

declare module "react-hook-form" {
  export function useForm<T extends Record<string, any> = Record<string, any>>(
    options?: any
  ): {
    register: (name: string, config?: any) => any;
    handleSubmit: (callback: (data: T) => void) => (event: any) => void;
    reset: () => void;
    formState: { errors: any };
  };
}

declare module "zustand" {
  export interface StoreApi<T> {
    setState: (
      partial: T | Partial<T> | ((state: T) => T | Partial<T>),
      replace?: boolean
    ) => void;
    getState: () => T;
    subscribe: (listener: (state: T, prevState: T) => void) => () => void;
    destroy: () => void;
  }

  export type StateCreator<T> = (
    set: (
      partial: T | Partial<T> | ((state: T) => T | Partial<T>),
      replace?: boolean
    ) => void,
    get: () => T,
    api: StoreApi<T>
  ) => T;

  export interface UseBoundStore<T> {
    (): T;
    <U>(selector: (state: T) => U, equals?: (a: U, b: U) => boolean): U;
    setState: StoreApi<T>["setState"];
    getState: StoreApi<T>["getState"];
    subscribe: StoreApi<T>["subscribe"];
    destroy: StoreApi<T>["destroy"];
  }

  export function create<T>(): (
    initializer: StateCreator<T>
  ) => UseBoundStore<T>;
  export function create<T>(initializer: StateCreator<T>): UseBoundStore<T>;
}

declare module "@microsoft/signalr" {
  export enum LogLevel {
    Trace = 0,
    Debug = 1,
    Information = 2,
    Warning = 3,
    Error = 4,
    Critical = 5,
    None = 6,
  }

  export interface HubConnection {
    on(eventName: string, callback: any): void;
    start(): Promise<void>;
    stop(): Promise<void>;
    invoke(methodName: string, ...args: any[]): Promise<any>;
  }

  export class HubConnectionBuilder {
    constructor();
    withUrl(url: string): HubConnectionBuilder;
    withAutomaticReconnect(): HubConnectionBuilder;
    configureLogging(level: LogLevel | number): HubConnectionBuilder;
    build(): HubConnection;
  }
}

declare module "next" {
  export type Metadata = any;
}

declare module "next/link" {
  import type { ReactNode } from "react";
  export interface LinkProps {
    href: string;
    children?: ReactNode;
    className?: string;
    title?: string;
    onClick?: (e?: any) => void;
    style?: any;
    target?: string;
    rel?: string;
    [key: string]: any;
  }
  function Link(props: LinkProps): any;
  export default Link;
}

declare module "next/image-types/global" {}

interface Window {
  SpeechRecognition?: any;
  webkitSpeechRecognition?: any;
}
