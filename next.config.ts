import type { NextConfig } from "next";

import { features } from "./config/features";

const nextConfig: NextConfig = {
  env: {
    /*
     * Cópia de features.clinic resolvida no build: os arquivos que vão para o navegador
     * comparam com ela (clinicEnabled em lib/features.ts) e o minificador apaga os textos
     * do consultório quando a flag está desligada. Não defina esta variável à mão.
     */
    NEXT_PUBLIC_FEATURE_CLINIC: String(features.clinic),
  },
};

export default nextConfig;
