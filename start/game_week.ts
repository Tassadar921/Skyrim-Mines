/*
|--------------------------------------------------------------------------
| Game week file
|--------------------------------------------------------------------------
|
| Hydrates the in-memory "week 1 start" override (app/helpers/game_week_helper.ts)
| from the site_settings table at boot, so an admin-configured date survives
| server restarts without every call site needing to hit the database.
|
| This file is preloaded for every process, `node ace migration:run` included: on a
| fresh database the table does not exist yet, so the default week 1 is kept until
| the next boot.
|
*/

import db from '@adonisjs/lucid/services/db';
import SiteSettingRepository from '#repositories/site_setting_repository';

if (await db.connection().schema.hasTable('site_settings')) {
    await new SiteSettingRepository().hydrateWeekOneStart();
}
