/**
 * @plan PLAN-20250901-TODOAI.P22
 * @requirement REQ-001
 * @plan PLAN-20250901-TODOAI.P11
 * @requirement REQ-004
 */

import { Request, Response, NextFunction } from "express";
import ConfigService from "../services/configService";
import { Config } from "../types";

const configService = new ConfigService();

/**
 * @plan PLAN-20250901-TODOAI.P22
 * @requirement REQ-001
 * @plan PLAN-20250901-TODOAI.P11
 * @requirement REQ-004.1
 * @pseudocode lines 10-20 from analysis/pseudocode/config-service.md
 */
export const loadConfig = async (
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    // Load config when middleware is called [pseudocode lines 10-19]
    const config: Config = configService.readConfigFile();

    // Attach config to request object [pseudocode line 15]
    (req as any).config = config;

    // Call next() to continue middleware chain [pseudocode line 18]
    next();
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
};

/**
 * @plan PLAN-20250901-TODOAI.P22
 * @requirement REQ-001
 * @plan PLAN-20250901-TODOAI.P11
 * @requirement REQ-004.2
 * @pseudocode lines 31-39 from analysis/pseudocode/config-service.md
 */
export const getConfig = async (req: Request, res: Response): Promise<void> => {
  try {
    // Return current configuration [pseudocode line 33]
    res.status(200).json((req as any).config);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
};
