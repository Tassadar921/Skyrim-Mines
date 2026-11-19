import transmit from '@adonisjs/transmit/services/main';

/**
 * Live updates pushed once a change is saved (after its transaction). Payloads are empty: each open page reloads
 * what it is allowed to see.
 */

/** Some users' balances changed (payment, balance edit or rollback, buyback from the barrel): landing pages refresh theirs. */
export function broadcastBalancesChanged(): void {
    transmit.broadcast('balances', {});
}

/** The miners' barrel changed (buyback from it): landing pages refresh their barrel quantities. */
export function broadcastBarrelChanged(): void {
    transmit.broadcast('barrel', {});
}
