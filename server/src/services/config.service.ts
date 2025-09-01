import { SystemConfig } from '../models/system-config.model';
import db from '../db/database';

export class ConfigService {
    static async getConfig(): Promise<SystemConfig> {
        return db.get('systemConfig').value();
    }

    static async updateConfig(updates: Partial<SystemConfig>): Promise<SystemConfig> {
        const currentConfig = await this.getConfig();
        const updatedConfig = {
            ...currentConfig,
            ...updates
        };

        db.get('systemConfig')
            .assign(updatedConfig)
            .write();

        return updatedConfig;
    }
}
