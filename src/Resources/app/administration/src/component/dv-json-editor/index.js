import template from './dv-json-editor.html.twig';
import JSONEditor from 'jsoneditor';
import 'jsoneditor/dist/jsoneditor.min.css';
import iconsSvgRaw from 'jsoneditor/dist/img/jsoneditor-icons.svg?raw';
import { jsonquery } from '@jsonquerylang/jsonquery';
import './dv-json-editor.css';

const { Component } = Shopware;

let _iconStyleRefCount = 0;

Component.register('dv-json-editor', {
    template,

    props: {
        value: {
            type: [Object, Array],
            default: null,
        },
        entity: {
            type: String,
            default: '',
        },
        entityId: {
            type: String,
            default: '',
        },
    },

    data() {
        return {
            editor: null,
            filterDebounce: null,
            filterInput: null,
            outsideClickHandler: null,
        };
    },

    watch: {
        value(newValue) {
            if (this.editor && newValue !== null) {
                this.editor.update(newValue);
            }
        },
    },

    mounted() {
        _iconStyleRefCount++;
        if (_iconStyleRefCount === 1) {
            const dataUri = `data:image/svg+xml;base64,${btoa(iconsSvgRaw)}`;
            const styleEl = document.createElement('style');
            styleEl.id = 'dv-json-editor-icons-style';
            styleEl.textContent = `.jsoneditor-icons { background-image: url('${dataUri}') !important; }`;
            document.head.appendChild(styleEl);
        }

        const options = {
            mode: 'view',
            search: false //use browser's native search to avoid issues with editor's search and large data sets
        };

        this.editor = new JSONEditor(this.$refs.container, options);

        if (this.value !== null) {
            this.editor.set(this.value);
        }

        Shopware.Store.get('dataViewSettings').loadIfNeeded().then(() => {
            if (Shopware.Store.get('dataViewSettings').expandAll && this.editor) {
                this.editor.expandAll();
            }
        });

        const menu = this.$refs.container.querySelector('.jsoneditor-menu');
        if (menu) {
            const cardView = document.querySelector('.sw-card-view__content');
            const offset = cardView ? parseFloat(getComputedStyle(cardView).paddingTop) : 0;
            menu.style.top = `-${offset}px`;

            const navBar = this.$refs.container.querySelector('.jsoneditor-navigation-bar');
            if (navBar) {
                navBar.style.position = 'sticky';
                navBar.style.top = `${menu.offsetHeight - offset}px`;
            }

            const copyBtn = document.createElement('button');
            copyBtn.type = 'button';
            copyBtn.title = this.$tc('dataView.editor.copyTitle');
            copyBtn.className = 'jsoneditor-copy-to-clipboard';
            copyBtn.addEventListener('click', () => {
                const pretty = Shopware.Store.get('dataViewSettings').prettyPrint;
                const text = JSON.stringify(this.editor.get(), null, pretty ? 2 : undefined);
                if (navigator.clipboard?.writeText) {
                    navigator.clipboard.writeText(text).catch(() => this._copyFallback(text));
                } else {
                    this._copyFallback(text);
                }
            });
            menu.appendChild(copyBtn);

            const downloadBtn = document.createElement('button');
            downloadBtn.type = 'button';
            downloadBtn.title = this.$tc('dataView.editor.downloadTitle');
            downloadBtn.className = 'dv-json-editor-download';
            downloadBtn.addEventListener('click', () => {
                const settings = Shopware.Store.get('dataViewSettings');
                const blob = new Blob([JSON.stringify(this.editor.get(), null, settings.prettyPrint ? 2 : undefined)], { type: 'application/json' });
                const url = URL.createObjectURL(blob);
                const a = document.createElement('a');
                a.href = url;
                const query = this.filterInput?.value?.trim();
                const parts = [
                    settings.domainPrefix ? window.location.hostname : null,
                    this.entity || 'data',
                    this.entityId || null,
                    query ? `(jsonquery=${query})` : null,
                ].filter(Boolean);
                a.download = `${parts.join('.')}.json`;
                document.body.appendChild(a);
                a.click();
                document.body.removeChild(a);
                URL.revokeObjectURL(url);
            });
            menu.appendChild(downloadBtn);

            // filter input
            const filterInput = document.createElement('input');
            filterInput.type = 'text';
            filterInput.placeholder = this.$tc('dataView.editor.filterPlaceholder');
            filterInput.className = 'dv-json-editor-filter';
            filterInput.addEventListener('input', () => {
                clearTimeout(this.filterDebounce);
                this.filterDebounce = setTimeout(() => {
                    const query = filterInput.value.trim();
                    const shouldExpandAll = Shopware.Store.get('dataViewSettings').expandAll;
                    if (!query) {
                        this.editor.set(this.value);
                        if (shouldExpandAll) this.editor.expandAll();
                        return;
                    }
                    try {
                        const result = jsonquery(this.value, query);
                        this.editor.set(result);
                        if (shouldExpandAll) this.editor.expandAll();
                    } catch {
                        // invalid query while typing, ignore
                    }
                }, 300);
            });
            this.filterInput = filterInput;

            // saved queries flyout button + panel
            const flyoutWrapper = document.createElement('div');
            flyoutWrapper.className = 'dv-json-editor-flyout-wrapper';

            const queriesBtn = document.createElement('button');
            queriesBtn.type = 'button';
            queriesBtn.title = this.$tc('dataView.editor.savedQueriesTitle');
            queriesBtn.className = 'dv-json-editor-queries-btn';

            const flyout = document.createElement('div');
            flyout.className = 'dv-json-editor-flyout';
            flyout.style.display = 'none';

            queriesBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                const isOpen = flyout.style.display !== 'none';
                if (isOpen) {
                    flyout.style.display = 'none';
                } else {
                    this._renderFlyout(flyout, filterInput);
                    flyout.style.display = 'block';
                }
            });

            this.outsideClickHandler = (e) => {
                if (!flyoutWrapper.contains(e.target)) {
                    flyout.style.display = 'none';
                }
            };
            document.addEventListener('click', this.outsideClickHandler);

            flyoutWrapper.appendChild(queriesBtn);
            flyoutWrapper.appendChild(flyout);

            const filterGroup = document.createElement('div');
            filterGroup.className = 'dv-json-editor-filter-group';
            filterGroup.appendChild(filterInput);
            filterGroup.appendChild(flyoutWrapper);
            menu.appendChild(filterGroup);
        }

    },

    beforeUnmount() {
        clearTimeout(this.filterDebounce);
        if (this.outsideClickHandler) {
            document.removeEventListener('click', this.outsideClickHandler);
            this.outsideClickHandler = null;
        }
        if (this.editor) {
            this.editor.destroy();
            this.editor = null;
        }
        _iconStyleRefCount--;
        if (_iconStyleRefCount === 0) {
            document.getElementById('dv-json-editor-icons-style')?.remove();
        }
    },

    methods: {
        _renderFlyout(flyout, filterInput) {
            flyout.innerHTML = '';
            const entityKey = this.entity || '_default';
            const store = Shopware.Store.get('dataViewSettings');
            const queries = store.getSavedQueriesForEntity(entityKey);

            // Save current button
            const saveCurrentBtn = document.createElement('button');
            saveCurrentBtn.type = 'button';
            saveCurrentBtn.className = 'dv-json-editor-flyout-save-current';
            saveCurrentBtn.textContent = this.$tc('dataView.editor.saveCurrent');
            saveCurrentBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                const query = filterInput.value.trim();
                if (!query) return;
                const current = store.getSavedQueriesForEntity(entityKey);
                if (!current.some((item) => item === query)) {
                    store.setSavedQueriesForEntity(entityKey, [...current, query]);
                }
                this._renderFlyout(flyout, filterInput);
            });
            flyout.appendChild(saveCurrentBtn);

            if (queries.length === 0) {
                const empty = document.createElement('div');
                empty.className = 'dv-json-editor-flyout-empty';
                empty.textContent = this.$tc('dataView.editor.noSavedQueries');
                flyout.appendChild(empty);
                return;
            }

            queries.forEach((query, index) => {
                const row = document.createElement('div');
                row.className = 'dv-json-editor-flyout-row';

                const label = document.createElement('span');
                label.className = 'dv-json-editor-flyout-label';
                label.textContent = query;
                label.title = query;
                label.addEventListener('click', () => {
                    filterInput.value = query;
                    filterInput.dispatchEvent(new Event('input'));
                    flyout.style.display = 'none';
                });

                const deleteBtn = document.createElement('button');
                deleteBtn.type = 'button';
                deleteBtn.className = 'dv-json-editor-flyout-delete';
                deleteBtn.textContent = '';
                deleteBtn.title = this.$tc('dataView.editor.deleteQuery');
                deleteBtn.addEventListener('click', (e) => {
                    e.stopPropagation();
                    const current = store.getSavedQueriesForEntity(entityKey);
                    store.setSavedQueriesForEntity(entityKey, current.filter((_, i) => i !== index));
                    this._renderFlyout(flyout, filterInput);
                });

                row.appendChild(label);
                row.appendChild(deleteBtn);
                flyout.appendChild(row);
            });
        },

        _copyFallback(text) {
            const ta = document.createElement('textarea');
            ta.value = text;
            ta.style.cssText = 'position:fixed;top:0;left:0;opacity:0;pointer-events:none;';
            document.body.appendChild(ta);
            ta.select();
            try { document.execCommand('copy'); } catch { /* nothing we can do */ }
            document.body.removeChild(ta);
        },
    },
});
