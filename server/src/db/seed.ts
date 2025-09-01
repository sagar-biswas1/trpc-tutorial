import bcrypt from 'bcryptjs';
import { UserService } from '../services/user.service';
import { ConfigService } from '../services/config.service';

async function seed() {
    // Create admin user
    const adminExists = await UserService.findByEmail('admin@example.com');
    if (!adminExists) {
        await UserService.create({
            email: 'admin@example.com',
            password: await bcrypt.hash('admin123', 10),
            name: 'Admin User',
            isAdmin: true,
            status: 'active'
        });
        console.log('✓ Admin user created');
    }

    // Set initial system config
    await ConfigService.updateConfig({
        maintenanceMode: false,
        signupsEnabled: true
    });
    console.log('✓ System config initialized');

    console.log('Database seeded successfully!');
}

seed().catch(console.error);
