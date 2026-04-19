import template from './sw-sales-channel-detail.html.twig';
import registerDataViewOverride from '../../../register-data-view-override';

registerDataViewOverride('sw-sales-channel-detail', 'salesChannel', template);
