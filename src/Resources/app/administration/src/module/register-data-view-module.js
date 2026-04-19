const { Module } = Shopware;

/**
 * Registers a DataView plugin module that injects a tab route into a core detail page.
 *
 * @param {string} moduleId       - Unique module identifier, e.g. 'data-view-sw-order'
 * @param {string} name           - Module name, e.g. 'DataViewSwOrder'
 * @param {string} detailRouteName - The core detail route to extend, e.g. 'sw.order.detail'
 * @param {string} path           - Full route path, e.g. '/sw/order/detail/:id/data-view'
 * @param {string} parentPath     - Parent list route, e.g. 'sw.order.index'
 * @param {string} privilege      - Required privilege, e.g. 'order.viewer'
 * @param {string} component      - Component to render in the tab
 */
export default function registerDataViewModule({
    moduleId,
    name,
    detailRouteName,
    path,
    parentPath,
    privilege,
    component = 'dv-generic-detail-tab',
}) {
    const customRouteName = `${detailRouteName}.dataView`;

    Module.register(moduleId, {
        type: 'plugin',
        name,
        title: 'DataView',
        color: '#5b7fff',

        routeMiddleware(next, currentRoute) {
            if (currentRoute.name === detailRouteName) {
                const children = currentRoute.children || [];
                const hasCustomRoute = children.some((childRoute) => childRoute.name === customRouteName);

                if (!hasCustomRoute) {
                    children.push({
                        component,
                        name: customRouteName,
                        isChildren: true,
                        path,
                        meta: {
                            parentPath,
                            privilege,
                        },
                    });
                }

                currentRoute.children = children;
            }

            next(currentRoute);
        },
    });
}
