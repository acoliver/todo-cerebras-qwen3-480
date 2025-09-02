/**
 * @plan PLAN-20250901-TODOAI.P22
 * @requirement REQ-001
 * @plan PLAN-20250901-TODOAI.P11
 * @requirement REQ-004
 */

import { Config } from "../types";
import fs from "fs";

class ConfigService {
  private config: Config | null = null;
  
  /**
   * @plan PLAN-20250901-TODOAI.P22
   * @requirement REQ-001
   * @plan PLAN-20250901-TODOAI.P11
   * @requirement REQ-004.1
   * @pseudocode lines 10-31 from analysis/pseudocode/config-service.md
   */
  readConfigFile(configPath: string = "./config.json"): Config {
    // Read config file [pseudocode line 21]
    const configFile = fs.readFileSync(configPath, "utf-8");

    // Parse JSON [pseudocode line 24]
    const configData = JSON.parse(configFile);

    // Validate against schema [pseudocode line 27]
    this.validateConfig(configData);

    // Return validated config [pseudocode line 29]
    this.config = configData;
    return configData;
  }

  /**
   * @plan PLAN-20250901-TODOAI.P22
   * @requirement REQ-001
   * @plan PLAN-20250901-TODOAI.P11
   * @requirement REQ-004.2
   * @pseudocode lines 37-44 from analysis/pseudocode/config-service.md
   */
  validateConfig(config: Config): boolean {
    // Try to validate config against schema [pseudocode lines 39-43]
    if (!config || !config.API_KEY_FILE || typeof config.PORT !== "number") {
      throw new Error("Invalid config");
    }
    return true;
  }

  /**
   * @plan PLAN-20250901-TODOAI.P22
   * @requirement REQ-001
   * @plan PLAN-20250901-TODOAI.P11
   * @requirement REQ-004.1
   * @pseudocode lines 51-58 from analysis/pseudocode/config-service.md
   */
  loadApiKey(): string {
    // Ensure config is loaded [pseudocode lines 53-55]
    if (!this.config) {
      this.readConfigFile();
    }

    // Read API key from file specified in config [pseudocode line 57]
    return fs.readFileSync(this.config!.API_KEY_FILE, "utf-8").trim();
  }
}

export default ConfigService;
