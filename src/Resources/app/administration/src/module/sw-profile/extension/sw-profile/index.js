import template from './sw-profile.html.twig';

const { Component } = Shopware;

Component.override('sw-profile-index', {
    template,
});
