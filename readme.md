# DataView Plugin

Provides an easy way to inspect actual data inside the shopware admin ui. 

![screenshot of the DataView tab in the product detail page](screenshot.png)

> **This plugin is strictly read-only and introduces no risk of data leakage.** It renders data that is already loaded by the Shopware admin for the currently authenticated user, using the same permissions and access controls enforced by the core. No data is sent to any external service, stored outside the browser, or exposed beyond what the logged-in user is already authorised to access.

Just install, enable and open the detail page of a supported entity to see the "DataView" tab.

## Supported Entities

- Products
- Orders
- Customers
- Sales Channels
- Promotions

## Features

- JSON browser with tree view
- Download and copy to clipboard functionality
- [JSON Query](https://jsonquerylang.org/) support
- Save frequent JSON queries per entity

## Installation

Add to your Shopware project's `composer.json`:

```json
{
    "repositories": [
        {
            "type": "vcs",
            "url": "https://github.com/Mtillmann/shopware-dataview"
        }
    ]
}
```

Then run:

```bash
composer require mtillmann/shopware-dataview:@dev
php bin/console plugin:refresh
php bin/console plugin:install --activate DataView
php bin/console cache:clear
```

## Setup

Once installed, navigate to your _user profile settings_, then "DataView Settings" and enable the DataView plugin for some entities.

The plugin rather is enabled on a per user basis, than globally, to prevent less tech-savvy users from being overwhelmed or confused.



## Uninstallation

```bash
php bin/console plugin:deactivate DataView
php bin/console plugin:uninstall DataView
php bin/console cache:clear
composer remove mtillmann/shopware-dataview
```


## Acknowledgements

Built using

- [tabler icons](https://tabler.io/icons)
- [jsoneditor](https://github.com/josdejong/jsoneditor)