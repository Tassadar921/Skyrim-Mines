import { BarrelRentalSchema } from '#database/schema';
import { manyToMany } from '@adonisjs/lucid/orm';
import type { ManyToMany } from '@adonisjs/lucid/types/relations';
import User from '#models/user';

export default class BarrelRental extends BarrelRentalSchema {
    /** People renting the barrel together (each person rents one barrel at most). */
    @manyToMany(() => User, { pivotTable: 'barrel_rental_tenants', pivotForeignKey: 'barrel_rental_id', pivotRelatedForeignKey: 'user_id', pivotTimestamps: true })
    declare tenants: ManyToMany<typeof User>;
}
