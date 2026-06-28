import { AppConfig } from './types.js';

const config: AppConfig = {
  title: 'PolyShopping',
};

export class ConfigRepository {
  find(): AppConfig {
    return config;
  }

  findTitle(): string {
    return config.title;
  }
}

export const configRepository = new ConfigRepository();
