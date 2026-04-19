import './extension/sw-customer-detail';
import registerDataViewModule from '../register-data-view-module';

registerDataViewModule({
    moduleId: 'data-view-sw-customer',
    name: 'DataViewSwCustomer',
    detailRouteName: 'sw.customer.detail',
    path: '/sw/customer/detail/:id/data-view',
    parentPath: 'sw.customer.index',
    privilege: 'customer.viewer',
});