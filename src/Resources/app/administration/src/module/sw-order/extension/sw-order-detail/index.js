import template from './sw-order-detail.html.twig';
import registerDataViewOverride from '../../../register-data-view-override';

registerDataViewOverride('sw-order-detail', 'order', template);
