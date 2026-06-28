import { AppConfig } from './types.js';
import { ConfigRepository, configRepository } from './repository.js';

export class ConfigService {
  constructor(private repo: ConfigRepository = configRepository) {}

  get(): AppConfig {
    return this.repo.find();
  }

  getTitle(): string {
    return this.repo.findTitle();
  }
}

export const configService = new ConfigService();
