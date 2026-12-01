import { defineConfig } from "vitest/config";
import react from "@vitejs/plugin-react";
import { readFileSync } from "node:fs";

/** The version people actually have installed is the iOS app's version, so read it from the Xcode project (package.json is not kept in step). */
const appVersion = (() => {
  try { return /MARKETING_VERSION = ([0-9.]+);/.exec(readFileSync("./ios/App/App.xcodeproj/project.pbxproj", "utf8"))?.[1] ?? "0.0.0"; } catch { return "0.0.0"; }
})();

export default defineConfig({ base: "./", plugins: [react()], define: { __APP_VERSION__: JSON.stringify(appVersion) }, test: { environment: "node" } });
