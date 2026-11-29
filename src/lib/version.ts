/* Build-time injected app version (provided by Vite define from APP_VERSION in CI). */

declare const __APP_VERSION__: string;
declare const __APP_VERSION_LABEL__: string;

export const APP_VERSION: string = typeof __APP_VERSION__ !== "undefined" ? __APP_VERSION__ : "dev";
export const APP_VERSION_LABEL: string =
  typeof __APP_VERSION_LABEL__ !== "undefined" ? __APP_VERSION_LABEL__ : "dev";
