import { BaseSchema } from '@adonisjs/lucid/schema';

export default class extends BaseSchema {
    protected tableName: string = 'site_settings';

    public async up(): Promise<void> {
        // Custom title of the landing page; null keeps the default one.
        this.schema.alterTable(this.tableName, (table) => {
            table.string('landing_title', 100).nullable();
        });
    }

    public async down(): Promise<void> {
        this.schema.alterTable(this.tableName, (table) => {
            table.dropColumn('landing_title');
        });
    }
}
