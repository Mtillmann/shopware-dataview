import './extension/sw-product-detail';
import './view/sw-product-detail-custom-tab';
import registerDataViewModule from '../register-data-view-module';

registerDataViewModule({
    moduleId: 'data-view-sw-product',
    name: 'DataView',
    detailRouteName: 'sw.product.detail',
    path: '/sw/product/detail/:id?/data-view',
    parentPath: 'sw.product.index',
    privilege: 'product.viewer',
    component: 'sw-product-detail-custom-tab',
});