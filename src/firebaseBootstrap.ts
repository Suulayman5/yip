declare global {
  // React Native Firebase uses this global flag to silence modular deprecation warnings.
  // eslint-disable-next-line no-var
  var RNFB_SILENCE_MODULAR_DEPRECATION_WARNINGS: boolean | undefined;
}

globalThis.RNFB_SILENCE_MODULAR_DEPRECATION_WARNINGS = true;

export {};
