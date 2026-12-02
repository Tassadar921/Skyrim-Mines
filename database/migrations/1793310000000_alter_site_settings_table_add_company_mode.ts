import { BaseSchema } from '@adonisjs/lucid/schema';

export default class extends BaseSchema {
    protected tableName: string = 'site_settings';

    public async up(): Promise<void> {
        // Kind of company (mine, farm, charcoal works, logging): changes what the workers are called.
        this.schema.alterTable(this.tableName, (table) => {
            table.string('company_mode', 20).notNullable().defaultTo('mine');
        });
    }

    public async down(): Promise<void> {
        this.schema.alterTable(this.tableName, (table) => {
            table.dropColumn('company_mode');
        });
    }
}
