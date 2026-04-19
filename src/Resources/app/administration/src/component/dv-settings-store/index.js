const CONFIG_KEY = 'dataView.entitySettings';
const SAVED_QUERIES_KEY = 'dataView.savedQueries';
const ENTITY_KEYS = ['product', 'order', 'customer', 'salesChannel', 'promotion'];

function buildSnapshot(store) {
    const snapshot = { expandAll: store.expandAll, prettyPrint: store.prettyPrint, domainPrefix: store.domainPrefix };
    ENTITY_KEYS.forEach((k) => {
        snapshot[k] = store[k];
    });
    return snapshot;
}

Shopware.Store.register({
    id: 'dataViewSettings',

    state: () => {
        const defaults = { _loaded: false, expandAll: false, prettyPrint: true, domainPrefix: false, savedQueries: {} };
        ENTITY_KEYS.forEach((key) => {
            defaults[key] = false;
        });
        return defaults;
    },

    actions: {
        async load() {
            const service = Shopware.Service('userConfigService');
            try {
                const result = await service.search([CONFIG_KEY, SAVED_QUERIES_KEY]);
                const saved = result?.data?.[CONFIG_KEY] ?? {};
                ENTITY_KEYS.forEach((key) => {
                    this[key] = saved[key] === true;
                });
                this.expandAll = saved.expandAll === true;
                this.prettyPrint = saved.prettyPrint !== false;
                this.domainPrefix = saved.domainPrefix === true;
                this.savedQueries = result?.data?.[SAVED_QUERIES_KEY] ?? {};
            } catch {
                ENTITY_KEYS.forEach((key) => {
                    this[key] = false;
                });
                this.expandAll = false;
                this.prettyPrint = true;
                this.domainPrefix = false;
                this.savedQueries = {};
            }
            this._loaded = true;
        },

        async loadIfNeeded() {
            if (!this._loaded) {
                await this.load();
            }
        },

        async setEnabled(key, value) {
            if (!ENTITY_KEYS.includes(key)) {
                return;
            }
            this[key] = value;

            const service = Shopware.Service('userConfigService');
            await service.upsert({ [CONFIG_KEY]: buildSnapshot(this) });
        },

        isEnabled(key) {
            return this[key] === true;
        },

        async setAll(value) {
            ENTITY_KEYS.forEach((key) => {
                this[key] = value;
            });

            const service = Shopware.Service('userConfigService');
            await service.upsert({ [CONFIG_KEY]: buildSnapshot(this) });
        },

        async setExpandAll(value) {
            this.expandAll = value;

            const service = Shopware.Service('userConfigService');
            await service.upsert({ [CONFIG_KEY]: buildSnapshot(this) });
        },

        async setPrettyPrint(value) {
            this.prettyPrint = value;

            const service = Shopware.Service('userConfigService');
            await service.upsert({ [CONFIG_KEY]: buildSnapshot(this) });
        },

        async setDomainPrefix(value) {
            this.domainPrefix = value;

            const service = Shopware.Service('userConfigService');
            await service.upsert({ [CONFIG_KEY]: buildSnapshot(this) });
        },

        getSavedQueriesForEntity(entityKey) {
            return (this.savedQueries || {})[entityKey] || [];
        },

        async setSavedQueriesForEntity(entityKey, queries) {
            if (!this.savedQueries) this.savedQueries = {};
            this.savedQueries = { ...this.savedQueries, [entityKey]: queries };
            const service = Shopware.Service('userConfigService');
            await service.upsert({ [SAVED_QUERIES_KEY]: this.savedQueries });
        },
    },
});
