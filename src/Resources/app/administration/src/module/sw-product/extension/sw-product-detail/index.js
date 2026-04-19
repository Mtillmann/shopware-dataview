import template from './sw-product-detail.html.twig';
import registerDataViewOverride from '../../../register-data-view-override';

registerDataViewOverride('sw-product-detail', 'product', template);
