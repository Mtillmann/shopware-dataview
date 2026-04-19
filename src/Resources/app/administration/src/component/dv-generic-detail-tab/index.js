import template from './dv-generic-detail-tab.html.twig';

const { Component } = Shopware;

const ENTITY_MAP = {
    'sw.order.detail.dataView': { api: 'order', key: 'order' },
    'sw.customer.detail.dataView': { api: 'customer', key: 'customer' },
    'sw.sales.channel.detail.dataView': { api: 'sales_channel', key: 'salesChannel' },
    'sw.promotion.v2.detail.dataView': { api: 'promotion', key: 'promotion' },
};

const ENTITY_ASSOCIATIONS = {
    order: [
        'lineItems',
        'lineItems.product',
        'transactions',
        'transactions.paymentMethod',
        'deliveries',
        'deliveries.shippingMethod',
        'deliveries.shippingOrderAddress',
        'deliveries.positions',
        'billingAddress',
        'currency',
        'stateMachineState',
        'orderCustomer',
        'tags',
        'documents',
    ],
    customer: [
        'addresses',
        'defaultBillingAddress',
        'defaultShippingAddress',
        'group',
        'language',
        'salutation',
        'tags',
    ],
    sales_channel: [
        'type',
        'language',
        'currency',
        'country',
        'paymentMethod',
        'shippingMethod',
        'domains',
        'languages',
        'currencies',
        'countries',
        'paymentMethods',
        'shippingMethods',
    ],
    promotion: [
        'discounts',
        'discounts.promotionDiscountPrices',
        'individualCodes',
        'setgroups',
        'orderRules',
        'personaRules',
        'cartRules',
    ],
};

Component.register('dv-generic-detail-tab', {
    template,
    inheritAttrs: false,

    inject: ['repositoryFactory'],

    data() {
        return {
            entityData: null,
            isLoading: false,
        };
    },

    computed: {
        routeName() {
            return this.$route?.name || '';
        },

        entityId() {
            return this.$route?.params?.id || '';
        },

        entityConfig() {
            return ENTITY_MAP[this.routeName] || null;
        },

        entityKey() {
            return this.entityConfig?.key || '';
        },
    },

    created() {
        this.loadEntity();
    },

    methods: {
        async loadEntity() {
            if (!this.entityConfig || !this.entityId) return;
            this.isLoading = true;
            try {
                const repository = this.repositoryFactory.create(this.entityConfig.api);
                const { Criteria } = Shopware.Data;
                const criteria = new Criteria();
                const associations = ENTITY_ASSOCIATIONS[this.entityConfig.api] || [];
                associations.forEach((a) => criteria.addAssociation(a));
                const result = await repository.get(this.entityId, Shopware.Context.api, criteria);
                this.entityData = result ? JSON.parse(JSON.stringify(result)) : null;
            } catch {
                this.entityData = null;
            } finally {
                this.isLoading = false;
            }
        },
    },
});
