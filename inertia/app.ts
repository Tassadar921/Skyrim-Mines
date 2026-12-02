import './css/app.css';
import 'vue-sonner/style.css';
import { client } from '~/client';
import Layout from '~/layouts/default.vue';
import { createInertiaApp, router } from '@inertiajs/vue3';
import { TuyauProvider } from '@adonisjs/inertia/vue';
import { createSSRApp, type DefineComponent, h } from 'vue';
import { resolvePageComponent } from '@adonisjs/inertia/helpers';
import { createI18nInstance, frMessages } from '~/i18n';
import type { WorkerNouns } from '~/lib/company_mode';

createInertiaApp({
    resolve: (name: string) => {
        return resolvePageComponent(`./pages/${name}.vue`, import.meta.glob<DefineComponent>('./pages/**/*.vue'), Layout);
    },

    setup({ el, App, props, plugin }): void {
        let workerNouns = props.initialPage.props.workerNouns as WorkerNouns | undefined;
        const i18n = createI18nInstance('fr', workerNouns);

        // The company mode can change while browsing (owners set it in the settings): the workers' name follows.
        router.on('navigate', (event) => {
            const nouns = event.detail.page.props.workerNouns as WorkerNouns | undefined;
            if (nouns && nouns.plural !== workerNouns?.plural) {
                workerNouns = nouns;
                i18n.global.setLocaleMessage('fr', frMessages(nouns));
            }
        });

        createSSRApp({
            render: () => h(TuyauProvider, { client }, { default: () => h(App, props) }),
        })
            .use(plugin)
            .use(i18n)
            .mount(el);
    },

    progress: {
        color: '#4B5563',
    },
});
