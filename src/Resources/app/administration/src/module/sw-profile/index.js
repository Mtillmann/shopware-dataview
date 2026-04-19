import './extension/sw-profile';
import './view/sw-profile-data-view-settings';
import enGB from '../../../../../snippet/en_GB/snippet.en-GB.json';
import deDE from '../../../../../snippet/de_DE/snippet.de-DE.json';

const { Module } = Shopware;

Module.register('data-view-sw-profile', {
    type: 'plugin',
    name: 'DataViewSwProfile',
    title: 'DataView',
    color: '#5b7fff',

    snippets: {
        'en-GB': enGB,
        'de-DE': deDE,
    },

    routeMiddleware(next, currentRoute) {
        if (currentRoute.name === 'sw.profile.index') {
            const children = currentRoute.children || [];
            const hasRoute = children.some((c) => c.name === 'sw.profile.index.dataViewSettings');

            if (!hasRoute) {
                children.push({
                    name: 'sw.profile.index.dataViewSettings',
                    component: 'sw-profile-data-view-settings',
                    path: 'data-view-settings',
                    isChildren: true,
                    meta: {
                        parentPath: 'sw.profile.index',
                    },
                });
            }

            currentRoute.children = children;
        }

        next(currentRoute);
    },
});
