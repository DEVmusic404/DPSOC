import { defineConfig, loadEnv } from 'vite';
import { existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
export default defineConfig(({mode}) => {
 const env=loadEnv(mode,process.cwd(),'VITE_');
 const hasLocal=existsSync(fileURLToPath(new URL('./public/downloads/DEVPOOL-Demo-Setup-1.0.0-demo1.exe',import.meta.url)));
 return { define:{ __DEMO_DOWNLOAD_AVAILABLE__:JSON.stringify(Boolean(env.VITE_DEMO_DOWNLOAD_URL || hasLocal)) },
  server:{host:'127.0.0.1',port:8001,strictPort:true}, preview:{host:'127.0.0.1',port:8001,strictPort:true},
  build:{copyPublicDir:true,chunkSizeWarningLimit:600}, ssr:{noExternal:['lucide-react']} };
});
