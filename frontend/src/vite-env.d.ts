/// <reference types="vite/client" />

import { EEnvironment } from '@lot/vendors/dist/interfaces/environment.enum';

interface ImportMetaEnv {
  readonly VITE_APP_PORT: number;
  readonly VITE_APP_ENV: EEnvironment;
  readonly VITE_APP_PATH_TO_ADMIN_DASHBOARD: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}