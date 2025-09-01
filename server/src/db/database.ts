import lowdb from 'lowdb';
import FileSync from 'lowdb/adapters/FileSync';
import path from 'path';
import { User } from '../models/user.model';

type Schema = {
    users: User[];
    systemConfig: {
        maintenanceMode: boolean;
        signupsEnabled: boolean;
    };
}

// Create db.json in the project root
const adapter = new FileSync<Schema>(path.join(__dirname, '../../db.json'));
const db = lowdb(adapter);

// Set defaults (will be used if db.json doesn't exist)
db.defaults({
    users: [],
    systemConfig: {
        maintenanceMode: false,
        signupsEnabled: true
    }
}).write();

export default db;
