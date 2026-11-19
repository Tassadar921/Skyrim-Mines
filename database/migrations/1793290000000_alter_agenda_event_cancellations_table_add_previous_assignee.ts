import { BaseSchema } from '@adonisjs/lucid/schema';

export default class extends BaseSchema {
    protected tableName: string = 'agenda_event_cancellations';

    public async up(): Promise<void> {
        // Who had taken the occurrence when it was cancelled, so restoring it gives it back to them.
        this.schema.alterTable(this.tableName, (table) => {
            table.uuid('previous_assignee_user_id').nullable().references('id').inTable('users').onDelete('SET NULL');
        });
    }

    public async down(): Promise<void> {
        this.schema.alterTable(this.tableName, (table) => {
            table.dropForeign(['previous_assignee_user_id']);
            table.dropColumn('previous_assignee_user_id');
        });
    }
}
