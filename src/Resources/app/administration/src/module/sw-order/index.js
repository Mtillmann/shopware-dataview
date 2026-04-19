import './extension/sw-order-detail';
import registerDataViewModule from '../register-data-view-module';

registerDataViewModule({
    moduleId: 'data-view-sw-order',
    name: 'DataViewSwOrder',
    detailRouteName: 'sw.order.detail',
    path: '/sw/order/detail/:id/data-view',
    parentPath: 'sw.order.index',
    privilege: 'order.viewer',
});