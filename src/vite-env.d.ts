/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_GOOGLE_APP_SCRIPT_URL: string
  readonly VITE_PASS_THRESHOLD: string
  readonly VITE_QUESTION_COUNT: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
