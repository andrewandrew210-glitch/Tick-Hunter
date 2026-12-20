import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.mixdorf.tickhunter',
  appName: 'Tick Hunter',
  webDir: 'www',
  backgroundColor: '#111315',
  plugins: {
    // Light status/nav bar icons to match the dark UI. The WebView is padded
    // inside the system bars, so the page needs no safe-area CSS.
    SystemBars: { style: 'DARK', insetsHandling: 'native' },
  },
};

export default config;
