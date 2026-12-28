import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
	appId: 'com.goodmetronome.app',
	appName: 'GEM - Good Enough Metronome',
	webDir: 'build',
	backgroundColor: '#000000',
	plugins: {
		SystemBars: {
			insetsHandling: 'native',
			style: 'DARK'
		}
	}
};

export default config;
