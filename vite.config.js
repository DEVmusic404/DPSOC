import { defineConfig, loadEnv } from 'vite';
import { defaultDemoDownloadUrl } from './src/download.js';
export default defineConfig(({mode}) => {
 const env=loadEnv(mode,process.cwd(),'VITE_');
 return { define:{ __DEMO_DOWNLOAD_AVAILABLE__:JSON.stringify(Boolean(env.VITE_DEMO_DOWNLOAD_URL || defaultDemoDownloadUrl)) },
  server:{host:'127.0.0.1',port:8001,strictPort:true}, preview:{host:'127.0.0.1',port:8001,strictPort:true},
  build:{copyPublicDir:true,chunkSizeWarningLimit:600}, ssr:{noExternal:['lucide-react']} };
});
