export {};

declare global {
  interface Window {
    desktop?: {
      isDesktop: boolean;
      electron: string;
      chrome: string;
      node: string;
      window: {
        minimize: () => void;
        toggleMaximize: () => void;
        close: () => void;
      };
    };
  }
}
