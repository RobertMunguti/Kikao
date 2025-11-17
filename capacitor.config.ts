import { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'app.lovable.fcb75e0b041b4078845343df0824bfd0',
  appName: 'tupatane-kikao-connections',
  webDir: 'dist',
  server: {
    url: 'https://fcb75e0b-041b-4078-8453-43df0824bfd0.lovableproject.com?forceHideBadge=true',
    cleartext: true
  },
  plugins: {
    SplashScreen: {
      launchShowDuration: 2000,
      backgroundColor: '#FF6B35',
      showSpinner: false,
    },
  },
};

export default config;