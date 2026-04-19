import template from './sw-product-detail-custom-tab.html.twig';

const { Component } = Shopware;

Component.register('sw-product-detail-custom-tab', {
    template,

    computed: {
        product() {
            const raw = Shopware.Store.get('swProductDetail').product;
            return raw ? JSON.parse(JSON.stringify(raw)) : null;
        },
    },
});