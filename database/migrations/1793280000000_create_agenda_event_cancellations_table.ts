import { BaseSchema } from '@adonisjs/lucid/schema';

export default class extends BaseSchema {
    protected tableName: string = 'agenda_event_cancellations';

    public async up(): Promise<void> {
        // One occurrence of a weekly event cancelled (by its start day), the rest of the series being unchanged.
        this.schema.createTable(this.tableName, (table) => {
            table.uuid('id').primary().defaultTo(this.raw('uuidv7()'));

            table.uuid('agenda_event_id').notNullable().references('id').inTable('agenda_events').onDelete('CASCADE');
            table.date('occurrence_date').notNullable();
            table.uuid('cancelled_by_user_id').nullable().references('id').inTable('users').onDelete('SET NULL');

            table.timestamp('created_at').notNullable();
            table.timestamp('updated_at').nullable();

            table.unique(['agenda_event_id', 'occurrence_date']);
        });
    }

    public async down(): Promise<void> {
        this.schema.dropTable(this.tableName);
    }
}
