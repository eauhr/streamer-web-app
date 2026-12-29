interface ImportMetaEnv {
  readonly VITE_TMDB_ENABLED: boolean | string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
