type Build = {
  readonly sha: string
  readonly date: string
  /** True only when the deploy workflow made the build. */
  readonly isRelease: boolean
}

declare const __BUILD__: Build

/** Set by vite.config.ts from Git and the clock at build time. */
export const build: Build = __BUILD__
