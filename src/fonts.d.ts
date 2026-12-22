declare module '*.woff2?inline' {
  const src: string;
  export default src;
}

/** Build time, shown on the Home screen so you can tell which version a phone has. */
declare const __BUILD__: string;
