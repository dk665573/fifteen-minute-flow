import { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.dk.fifteenminuteflow',
  appName: '15-Minute Timer',
  webDir: 'dist',
  server: {
    url: 'https://2d3a08e1-2e88-4203-a5ff-9bce8c8867fe.lovableproject.com?forceHideBadge=true',
    cleartext: true
  }
};

export default config;
