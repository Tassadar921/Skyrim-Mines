import './css/app.css';
import 'vue-sonner/style.css';
import { client } from '~/client';
import Layout from '~/layouts/default.vue';
import { createInertiaApp, router } from '@inertiajs/vue3';
import { TuyauProvider } from '@adonisjs/inertia/vue';
import { createSSRApp, type DefineComponent, h } from 'vue';
import { resolvePageComponent } from '@adonisjs/inertia/helpers';
import { createI18nInstance, frMessages } from '~/i18n';
import { sameVocabulary, type CompanyVocabulary } from '~/lib/company_mode';

createInertiaApp({
    resolve: (name: string) => {
        return resolvePageComponent(`./pages/${name}.vue`, import.meta.glob<DefineComponent>('./pages/**/*.vue'), Layout);
    },

    setup({ el, App, props, plugin }): void {
        let vocabulary = props.initialPage.props.vocabulary as CompanyVocabulary | undefined;
        const i18n = createI18nInstance('fr', vocabulary);

        // The company mode can change while browsing (owners set it in the settings): the words follow.
        router.on('navigate', (event) => {
            const next = event.detail.page.props.vocabulary as CompanyVocabulary | undefined;
            if (next && !sameVocabulary(next, vocabulary)) {
                vocabulary = next;
                i18n.global.setLocaleMessage('fr', frMessages(next));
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
