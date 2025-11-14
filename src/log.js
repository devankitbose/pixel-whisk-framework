import { PW_Config } from "./config.js";

export const PW_Log = {
  info: (...msg) => PW_Config.debug && console.log("[PW]", ...msg),
  warn: (...msg) => console.warn("[PW WARNING]", ...msg),
  error: (...msg) => console.error("[PW ERROR]", ...msg),
};
