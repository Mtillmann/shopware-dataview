const { Component } = Shopware;

export default function registerDataViewOverride(componentName, entityKey, template) {
    Component.override(componentName, {
        template,

        computed: {
            showDataViewTab() {
                return Shopware.Store.get('dataViewSettings').isEnabled(entityKey);
            },
        },

        created() {
            Shopware.Store.get('dataViewSettings').loadIfNeeded();
        },
    });
}
