import db from '@adonisjs/lucid/services/db';
import BaseRepository from '#repositories/base/base_repository';
import BarrelRental from '#models/barrel_rental';

export type BarrelRentalStatus = 'vacant' | 'upToDate' | 'late';

export type BarrelRentalTenant = { id: string; username: string; role: string };

export type BarrelRentalRow = {
    id: string;
    label: string;
    price: number;
    tenants: BarrelRentalTenant[];
    lastPaidWeek: number | null;
    totalPaid: number;
    paymentCount: number;
    status: BarrelRentalStatus;
};

export type BarrelRentalInput = { label: string; price: string; userIds: string[] };

export default class BarrelRentalRepository extends BaseRepository<typeof BarrelRental> {
    constructor() {
        super(BarrelRental);
    }

    public async paginate(params: {
        page: number;
        perPage: number;
        sort: string;
        dir: 'asc' | 'desc';
        search?: string;
        status?: BarrelRentalStatus;
        currentWeek: number;
    }): Promise<{ rows: BarrelRentalRow[]; total: number }> {
        const { page, perPage, dir, search, status, currentWeek } = params;

        const [rawRows, tenantRows] = await Promise.all([
            db
                .from('barrel_rentals')
                .leftJoin('barrel_rental_payments', 'barrel_rental_payments.rental_id', 'barrel_rentals.id')
                .select('barrel_rentals.id as id', 'barrel_rentals.label as label', 'barrel_rentals.price as price')
                .max('barrel_rental_payments.week_number as lastPaidWeek')
                .sum('barrel_rental_payments.amount_paid as totalPaid')
                .count('barrel_rental_payments.id as paymentCount')
                .groupBy('barrel_rentals.id', 'barrel_rentals.label', 'barrel_rentals.price'),
            db
                .from('barrel_rental_tenants')
                .join('users', 'users.id', 'barrel_rental_tenants.user_id')
                .select('barrel_rental_tenants.barrel_rental_id as rentalId', 'users.id as id', 'users.username as username', 'users.role as role')
                .orderBy('users.username', 'asc'),
        ]);

        const tenantsByRental = new Map<string, BarrelRentalTenant[]>();
        for (const tenant of tenantRows) {
            tenantsByRental.set(tenant.rentalId, [...(tenantsByRental.get(tenant.rentalId) ?? []), { id: tenant.id, username: tenant.username, role: tenant.role }]);
        }

        let rows: BarrelRentalRow[] = rawRows.map((row) => {
            const price = Number(row.price);
            const lastPaidWeek = row.lastPaidWeek === null ? null : Number(row.lastPaidWeek);
            const tenants = tenantsByRental.get(row.id) ?? [];
            const rowStatus: BarrelRentalStatus = !tenants.length ? 'vacant' : price === 0 || (lastPaidWeek !== null && lastPaidWeek >= currentWeek) ? 'upToDate' : 'late';

            return {
                id: row.id,
                label: row.label,
                price,
                tenants,
                lastPaidWeek,
                totalPaid: Number(row.totalPaid ?? 0),
                paymentCount: Number(row.paymentCount ?? 0),
                status: rowStatus,
            };
        });

        if (search) {
            const needle = search.toLowerCase();
            rows = rows.filter((row) => row.label.toLowerCase().includes(needle) || row.tenants.some((tenant) => tenant.username.toLowerCase().includes(needle)));
        }

        if (status) {
            rows = rows.filter((row) => row.status === status);
        }

        rows.sort((a, b) => {
            const comparison = a.label.toLowerCase().localeCompare(b.label.toLowerCase());
            return dir === 'asc' ? comparison : -comparison;
        });

        const total = rows.length;
        const start = (page - 1) * perPage;

        return { rows: rows.slice(start, start + perPage), total };
    }

    public async findOrFail(id: string): Promise<BarrelRental> {
        return BarrelRental.query()
            .where('id', id)
            .preload('tenants', (tenants) => tenants.orderBy('username', 'asc'))
            .firstOrFail();
    }

    /** Ids of the given users already renting another barrel than `rentalId` (none may rent two). */
    public async tenantsElsewhere(userIds: string[], rentalId?: string): Promise<string[]> {
        if (!userIds.length) return [];
        const query = db.from('barrel_rental_tenants').whereIn('user_id', userIds).select('user_id');
        if (rentalId) query.whereNot('barrel_rental_id', rentalId);
        const rows = await query;
        return rows.map((row) => row.user_id);
    }

    public async create(data: BarrelRentalInput): Promise<BarrelRental> {
        return db.transaction(async (trx) => {
            const rental = await BarrelRental.create({ label: data.label, price: data.price }, { client: trx });
            await rental.related('tenants').sync(data.userIds, true, trx);
            return rental;
        });
    }

    public async update(id: string, data: BarrelRentalInput): Promise<BarrelRental> {
        return db.transaction(async (trx) => {
            const rental = await BarrelRental.findOrFail(id, { client: trx });
            await rental.merge({ label: data.label, price: data.price }).save();
            await rental.related('tenants').sync(data.userIds, true, trx);
            return rental;
        });
    }

    public async delete(id: string): Promise<void> {
        const rental = await BarrelRental.findOrFail(id);
        await rental.delete();
    }
}
