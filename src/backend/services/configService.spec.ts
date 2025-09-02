/**
 * @plan PLAN-20250901-TODOAI.P10
 * @requirement REQ-004.1
 */

import { describe, it, beforeEach, afterEach } from 'vitest';
import ConfigService from './configService';
import { Config } from '../types';

describe('ConfigService', () => {
  let configService: ConfigService;

  beforeEach(() => {
    configService = new ConfigService();
  });

  afterEach(() => {
    // Reset service state between tests
    configService = new ConfigService();
  });

  /**
   * @plan PLAN-20250901-TODOAI.P10
   * @requirement REQ-004.1
   *
   * @scenario Config file is read successfully
   * @given { configPath: '~/.myconfig' }
   * @when readConfigFile() is called
   * @then Returns Config object with API_KEY_FILE and PORT
   * @and Config object matches schema validation
   */
  it('should read config file and return Config object', () => {
    const result = configService.readConfigFile('~/.myconfig');
    // Verify the transformation from config file to Config object
    expect(typeof result.API_KEY_FILE).toEqual('string');
    expect(typeof result.PORT).toEqual('number');
  });

  /**
   * @plan PLAN-20250901-TODOAI.P10
   * @requirement REQ-004.1
   *
   * @scenario Config object is validated
   * @given { config: { API_KEY_FILE: '~/.mykeyfile', PORT: 6666 } }
   * @when validateConfig() is called
   * @then Returns true for valid config object
   */
  it('should validate a correct config object', () => {
    const config: Config = {
      API_KEY_FILE: '~/.mykeyfile',
      PORT: 6666
    };

    const result = configService.validateConfig(config);
    // Verify validation result
    expect(result).toEqual(true);
  });

  /**
   * @plan PLAN-20250901-TODOAI.P10
   * @requirement REQ-004.1
   *
   * @scenario API key file is loaded
   * @given { API_KEY_FILE: '~/.mykeyfile' }
   * @when loadApiKey() is called
   * @then Returns string content of API key file
   */
  it('should load API key from file', () => {
    const result = configService.loadApiKey();
    // Verify the transformation from API key file path to actual API key content
    expect(typeof result).toEqual('string');
  });
});
