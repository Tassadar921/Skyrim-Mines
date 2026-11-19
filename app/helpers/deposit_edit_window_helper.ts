export const DEPOSIT_EDIT_WINDOW_MINUTES = 60;

/**
 * Part of a deposit already gone from the depositor's barrel (bought back, or adjusted away): the barrel can't go
 * below 0, so the deposit can't be lowered under this quantity, and can only be moved to another resource or
 * deleted while it is 0. `barrelQuantity` is the depositor's current barrel for the deposit's resource.
 */
export function lockedDepositQuantity(depositQuantity: number, barrelQuantity: number): number {
    return Math.max(0, depositQuantity - Math.max(0, barrelQuantity));
}
