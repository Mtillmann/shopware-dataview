import template from './sw-customer-detail.html.twig';
import registerDataViewOverride from '../../../register-data-view-override';

registerDataViewOverride('sw-customer-detail', 'customer', template);
