import { BaseSchema } from '@adonisjs/lucid/schema';

export default class extends BaseSchema {
    public async up(): Promise<void> {
        // A barrel can now be rented by several people (each person still in one barrel at most); the rent and its
        // weekly payments stay on the barrel. Existing tenants are carried over.
        this.schema.createTable('barrel_rental_tenants', (table) => {
            table.uuid('id').primary().defaultTo(this.raw('uuidv7()'));

            table.uuid('barrel_rental_id').notNullable().references('id').inTable('barrel_rentals').onDelete('CASCADE');
            table.uuid('user_id').notNullable().references('id').inTable('users').onDelete('CASCADE');

            table.timestamp('created_at').notNullable();
            table.timestamp('updated_at').nullable();

            table.unique(['user_id']);
        });

        this.defer(async (db) => {
            const rentals = await db.from('barrel_rentals').whereNotNull('user_id').select('id', 'user_id');
            for (const rental of rentals) {
                await db.table('barrel_rental_tenants').insert({ barrel_rental_id: rental.id, user_id: rental.user_id, created_at: new Date() });
            }
        });

        this.schema.alterTable('barrel_rentals', (table) => {
            table.dropColumn('user_id');
        });
    }

    public async down(): Promise<void> {
        this.schema.alterTable('barrel_rentals', (table) => {
            table.uuid('user_id').nullable().references('id').inTable('users').onDelete('SET NULL');
        });
        this.defer(async (db) => {
            const tenants = await db.from('barrel_rental_tenants').select('barrel_rental_id', 'user_id').orderBy('created_at', 'asc');
            const seen = new Set<string>();
            for (const tenant of tenants) {
                if (seen.has(tenant.barrel_rental_id)) continue;
                seen.add(tenant.barrel_rental_id);
                await db.from('barrel_rentals').where('id', tenant.barrel_rental_id).update({ user_id: tenant.user_id });
            }
        });
        this.schema.dropTable('barrel_rental_tenants');
    }
}
