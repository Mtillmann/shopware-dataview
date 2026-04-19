import './extension/sw-promotion-v2-detail';
import registerDataViewModule from '../register-data-view-module';

registerDataViewModule({
    moduleId: 'data-view-sw-promotion-v2',
    name: 'DataViewSwPromotionV2',
    detailRouteName: 'sw.promotion.v2.detail',
    path: '/sw/promotion/v2/detail/:id?/data-view',
    parentPath: 'sw.promotion.v2.index',
    privilege: 'promotion.viewer',
});