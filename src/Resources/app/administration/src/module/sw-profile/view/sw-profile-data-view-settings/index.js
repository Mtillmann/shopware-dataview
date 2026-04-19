import template from './sw-profile-data-view-settings.html.twig';

const { Component } = Shopware;

Component.register('sw-profile-data-view-settings', {
    template,

    computed: {
        dataViewSettingsStore() {
            return Shopware.Store.get('dataViewSettings');
        },

        allEnabled() {
            return this.entities.every((e) => this.dataViewSettingsStore[e.key] === true);
        },

        expandAll() {
            return this.dataViewSettingsStore.expandAll === true;
        },

        prettyPrint() {
            return this.dataViewSettingsStore.prettyPrint === true;
        },

        domainPrefix() {
            return this.dataViewSettingsStore.domainPrefix === true;
        },

        entities() {
            return [
                { key: 'product', label: this.$tc('dataView.settings.entities.product') },
                { key: 'order', label: this.$tc('dataView.settings.entities.order') },
                { key: 'customer', label: this.$tc('dataView.settings.entities.customer') },
                { key: 'salesChannel', label: this.$tc('dataView.settings.entities.salesChannel') },
                { key: 'promotion', label: this.$tc('dataView.settings.entities.promotion') },
            ];
        },
    },

    created() {
        this.dataViewSettingsStore.loadIfNeeded();
    },

    methods: {
        onToggle(key, value) {
            this.dataViewSettingsStore.setEnabled(key, value);
        },

        onToggleAll(value) {
            this.dataViewSettingsStore.setAll(value);
        },

        onExpandAllChange(value) {
            this.dataViewSettingsStore.setExpandAll(value);
        },

        onPrettyPrintChange(value) {
            this.dataViewSettingsStore.setPrettyPrint(value);
        },

        onDomainPrefixChange(value) {
            this.dataViewSettingsStore.setDomainPrefix(value);
        },
    },
});
