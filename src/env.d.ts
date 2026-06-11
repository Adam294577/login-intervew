/// <reference types="vite/client" />

interface ImportMetaEnv {
  /** API 服務位址 */
  readonly VITE_API_BASE_URL: string
  /** 面試者英文名,帶在每個請求的 interviewerName header */
  readonly VITE_INTERVIEWER_NAME: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
