export {};

interface SystemInfoData {
  platform: string;
  arch: string;
  nodeVersion: string;
  chromeVersion: string;
  electronVersion: string;
  cpuCores: number;
  totalMemory: string;
  freeMemory: string;
  uptime: string;
}

declare global {
  interface Window {
    versions: {
      node: () => string;
      chrome: () => string;
      electron: () => string;
    };
    systemInfo: {
      getInfo: () => Promise<SystemInfoData>;
    };
  }
}
