# Klementine UI

Laravel Blade component library built on [Bootstrap 6](https://getbootstrap.com/docs/6.0/) and Alpine.js. Provides form controls, overlays, file uploads, and a shared design token layer for Laravel applications.

## Requirements

- PHP 8.3+
- Laravel 13+
- Node.js 20+ with npm
- Vite (via `laravel-vite-plugin`)
- Browsers supported by Bootstrap 6 Alpha 2: Chrome/Edge 138+, Firefox 147+, Safari 26+

## Installation

### 1. Composer

Add the package to your Laravel project. For local development, use a path repository:

```bash
composer require codeartlv/klementine-ui
```

The service provider is auto-discovered via Laravel package discovery.

### 2. Publish configuration (optional)

```bash
php artisan vendor:publish --tag=klementine-config
```

This creates `config/klementine.php`:

```php
return [
    'component_prefix' => 'ui', // Blade tags become <x-ui-button>, <x-ui-input>, etc.
    'icons' => [
        'library' => 'bootstrap', // bootstrap|svg
        'prefix' => 'icon-',
    ],
];
```

If the config file is not published, the prefix defaults to `ui`.

### 3. Frontend dependencies

After `composer require`, install the package's npm dependencies:

```bash
php artisan klementine-ui:install
```

This runs `npm install` in the package directory (works for path repos and `vendor/codeartlv/klementine-ui`). Node.js must be available on the machine.

### 4. Vite alias

Add a path alias in `vite.config.mjs` so imports resolve to the package resources and its `node_modules`:

```js
import path from 'path';

export default defineConfig({
	resolve: {
		alias: {
			'@klementine-ui': path.resolve('vendor/codeartlv/klementine-ui/resources'),
		},
		modules: [
			path.resolve('node_modules'),
			path.resolve('vendor/codeartlv/klementine-ui/node_modules'),
		],
	},
});
```

### 5. Application entry point

Create or update `resources/js/app.js`:

```js
import KlementineUI from '@klementine-ui/js';

KlementineUI.configureAlpine((Alpine) => {
	// Register custom Alpine components (optional)
});

KlementineUI.start();
```

To use a custom SVG sprite instead of Bootstrap Icons, import the sprite and switch the library:

```js
import 'virtual:svg-icons-register';
import KlementineUI from '@klementine-ui/js';

KlementineUI.configureIcons({
	library: 'svg',
	prefix: 'icon-',
}).start();
```

Include Vite assets in your layout:

```blade
@vite(['resources/js/app.js', 'resources/css/app.css'])
```

Add a CSRF meta tag for AJAX forms and overlays:

```blade
<meta name="csrf-token" content="{{ csrf_token() }}">
```

### 6. Styles

Import Klementine styles in your app CSS:

```css
@import '@klementine-ui/css/app.css';
```

It layers Bootstrap, Bootstrap Icons, design tokens, form styles, and per-component CSS.

## Preview

When running locally, open the component preview at:

```
http://localhost/klementine-ui
```

(Requires the package dev routes — registered on the `localhost` domain.)

Each component demo lives in `resources/views/preview/components/`.

## Architecture

| Layer             | Location                             | Purpose                            |
| ----------------- | ------------------------------------ | ---------------------------------- |
| Blade components  | `src/View/Components/`               | Server-rendered UI tags            |
| Blade views       | `resources/views/`                   | Component markup                   |
| Alpine components | `resources/js/alpine-components/`    | Auto-registered as `Alpine.data()` |
| UI factories      | `resources/js/ui-components/`        | Programmatic DOM builders          |
| Overlay loader    | `resources/js/lib/overlay-loader.js` | Shared dialog/drawer AJAX logic    |

Alpine components are registered automatically from filenames:

| File               | Alpine name     | Usage                               |
| ------------------ | --------------- | ----------------------------------- |
| `dialog.js`        | `dialog`        | `x-data="dialog(url, caption, id)"` |
| `drawer.js`        | `drawer`        | `x-data="drawer(url, caption, id)"` |
| `form.js`          | `form`          | `x-data="form"` on `<x-ui-form>`    |
| `fileUploader.js`  | `fileUploader`  | Used by `<x-ui-uploader>`           |
| `passwordField.js` | `passwordField` | Used by `<x-ui-password>`           |
| `autocomplete.js`  | `autocomplete`  | Used by `<x-ui-autocomplete>`       |
| `tags.js`          | `tags`          | Used by `<x-ui-tags>`               |

---

## Components

All examples use the default `ui` prefix: `<x-ui-{name}>`. Replace `ui` if you changed `component_prefix` in config.

Visual props follow Bootstrap 6: `theme`, `appearance`, `size`.

### Avatar

```blade
<x-ui-avatar image="https://example.com/photo.jpg" loading="lazy" />
<x-ui-avatar initials="BS" />
```

### Badge

```blade
<x-ui-badge label="New" theme="primary" />
<x-ui-badge label="Draft" theme="secondary" appearance="outline" pill />
```

| Prop / attribute | Description                          |
| ---------------- | ------------------------------------ |
| `label`          | Badge text                           |
| `theme`          | `primary`, `success`, `secondary`, `warning`, `danger` |
| `appearance`     | `solid`, `subtle`, `outline`         |
| `pill`           | Rounded pill shape                   |

### Button

```blade
<x-ui-button label="Save" theme="primary" appearance="solid" />
<x-ui-button type="submit" label="Submit" theme="primary" span />
```

| Prop         | Description                          |
| ------------ | ------------------------------------ |
| `label`      | Button text                          |
| `type`       | `button` (default), `submit`, `reset` |
| `theme`      | Bootstrap theme color                |
| `appearance` | `solid`, `outline`, `subtle`, `text` |
| `size`       | `xs`, `sm`, `lg`                     |
| `span`       | Full-width block button              |

### Button group

Renders Bootstrap 6 [button group](https://getbootstrap.com/docs/6.0/components/button-group/) markup.

```blade
<x-ui-button-group label="View">
    <x-ui-button type="button" appearance="solid" theme="secondary" label="Board" />
    <x-ui-button type="button" appearance="outline" theme="secondary" label="List" />
</x-ui-button-group>
```

| Prop / attribute | Description                          |
| ---------------- | ------------------------------------ |
| `label`          | Accessible name (`aria-label`)       |
| `size`           | `xs`, `sm`, `lg`                     |
| `vertical`       | Stack buttons with `.btn-group-vertical` |
| `divider`        | Add `.btn-group-divider`             |

### Callout

```blade
<x-ui-callout
    title="Heads up"
    message="Something needs your attention."
    theme="warning"
/>
```

### Checkbox

```blade
<x-ui-checkbox name="agree" label="I agree" value="1" />
```

### Switch

```blade
<x-ui-switch name="notify" label="Email notifications" />
```

### Radio

```blade
<x-ui-radio name="plan" label="Basic" value="basic" />
```

### Input

```blade
<x-ui-input name="name" label="Name" hint="Your full name" />
<x-ui-input name="email" label="Email" type="email" required />
```

### Textarea

```blade
<x-ui-textarea name="bio" label="Bio" hint="Tell us about yourself" />
```

### Select

```blade
<x-ui-select name="country" label="Country" :options="$options" placeholder="Choose…" />
```

### Autocomplete

```blade
<x-ui-autocomplete name="city" label="City" :source="route('cities.search')" />
```

The source endpoint should return `{ suggestions: [{ value, data }] }`.

### Tags

```blade
<x-ui-tags name="stack" label="Stack" :source="route('tags.search')" />
```

### Datepicker

```blade
<x-ui-datepicker name="date" label="Date" :value="$date" max="today" format="d.m.Y" />
```

Uses Bootstrap Datepicker. The field submits an ISO date (`YYYY-MM-DD`). `format` is the display format (`d.m.Y`, `Y-m-d`, and similar PHP date tokens).

### Password

```blade
<x-ui-password
    name="password"
    label="Password"
    policy="min:8,max:64,lowercase,uppercase,number,special"
/>
```

### Form

```blade
<x-ui-form method="post" action="{{ route('profile.update') }}">
    <x-ui-form-group>
        <x-ui-input name="name" label="Name" />
        <x-ui-input name="email" label="Email" type="email" />
        <x-ui-button type="submit" label="Save" theme="primary" span />
    </x-ui-form-group>
</x-ui-form>
```

### Dialog

```blade
<x-ui-dialog label="Confirm" id="confirm-dialog">
    <p>Are you sure?</p>
    <x-slot:footer>
        <x-ui-button label="Close" theme="primary" data-bs-dismiss="dialog" />
    </x-slot:footer>
</x-ui-dialog>

<button data-bs-toggle="dialog" data-bs-target="#confirm-dialog">Open</button>
```

```blade
<x-ui-dialog label="Edit">
    ...
</x-ui-dialog>
```

| Prop / attribute | Description                          |
| ---------------- | ------------------------------------ |
| `label`          | Dialog title                         |
| `scrollable`     | Scroll the body while header and footer stay fixed. Enabled by default. Pass `:scrollable="false"` to disable. |

```blade
<a href="#" x-data="dialog('{{ route('items.edit', $item) }}', 'Edit item')">
    Edit
</a>
```

### Drawer

```blade
<a href="#" x-data="drawer('{{ route('menu') }}', 'Menu')">Open menu</a>
```

Close buttons inside a drawer use `data-bs-dismiss="drawer"`.

### Accordion

```blade
<x-ui-accordion :items="$items" />
```

### Uploader

```blade
<x-ui-uploader
    name="files"
    data-uploadroute="{{ route('upload') }}"
    data-deleteroute="{{ route('upload.delete') }}"
    data-limit="5"
/>
```

### Icon

```blade
<x-ui-icon name="upload" />
```

By default, icons use Bootstrap Icons names. Set `klementine.icons.library` to `svg` to render sprite symbols such as `#icon-upload`. Missing SVG symbols fall back to Bootstrap Icons. Pass `{ fallback: false }` to `configureIcons()` to keep missing symbols as empty SVG icons.

### Spinner

```blade
<x-ui-spinner />
```

### Pagination

```blade
<x-ui-pagination :paginator="$users" />
<x-ui-pagination :paginator="$users" with-summary with-edges />
```

### Form group

```blade
<x-ui-form-group>
    <x-ui-input name="first" label="First name" />
    <x-ui-input name="last" label="Last name" />
</x-ui-form-group>
```

---

## JavaScript API

```js
import KlementineUI from '@klementine-ui/js';

KlementineUI.configureAlpine((Alpine) => {
	Alpine.data('myComponent', () => ({
		/* … */
	}));
}).start();
```

`start()` loads Alpine components, starts Alpine, and initializes Bootstrap datepickers, dialogs, drawers, and menus.

---

## Translations

Publish or extend translation files at `lang/{locale}/components.php` under the `klementine-ui` namespace.

---

## Development

```bash
# In the Laravel app
npm run dev
php artisan serve
```

Visit `http://localhost/klementine-ui` for the live component preview.
