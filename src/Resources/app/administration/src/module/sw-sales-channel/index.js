import './extension/sw-sales-channel-detail';
import registerDataViewModule from '../register-data-view-module';

registerDataViewModule({
    moduleId: 'data-view-sw-sales-channel',
    name: 'DataViewSwSalesChannel',
    detailRouteName: 'sw.sales.channel.detail',
    path: '/sw/sales/channel/detail/:id/data-view',
    parentPath: 'sw.sales.channel.list',
    privilege: 'sales_channel.viewer',
});