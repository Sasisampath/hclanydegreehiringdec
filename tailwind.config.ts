import type { Config } from "tailwindcss";
export default {
  content:["./src/**/*.{ts,tsx}"],
  theme:{extend:{colors:{brand:"#0a66c2",ink:"#172436",muted:"#586a80",pale:"#edf5ff"}}},
  plugins:[],
} satisfies Config;
