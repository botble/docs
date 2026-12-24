---
title: Extending KYC
description: Add new subject scopes, document types, notification channels, and custom behaviour.
---

# Extending KYC

The plugin is designed to be extended without forking. Here are the three most common extension points.

## Adding a new subject scope

The plugin ships scopes for customers, vendors, real estate agents, employers and job seekers. You can add more, e.g. `affiliate` or `driver`, from your own plugin or service provider. The scope needs an Eloquent model whose users sign in through their own auth guard.

### Step 1 - Register the scope

Add the definition in the `boot()` method of your service provider:

```php
public function boot(): void
{
    config([
        'plugins.kyc.subjects.affiliate' => [
            'model'                 => \App\Models\Affiliate::class,
            'guard'                 => 'affiliate',
            'label'                 => 'Affiliate Partner',
            'enabled_setting'       => 'kyc_affiliate_enabled',
            'listing_gate_setting'  => null,
            'checkout_gate_setting' => null,
            'required_documents'    => ['passport', 'national_id', 'tax_certificate'],
            'notification_channel'  => 'mail',
            'dashboard_link_label'  => 'Verify your affiliate account',
            'url_slug'              => 'affiliate',
        ],
    ]);
}
```

::: tip Config file instead of code
From version 1.0.4 you can also publish the config with `php artisan vendor:publish --tag=kyc-config` and add the scope under `subjects` in `config/plugins/kyc/kyc.php`. Earlier versions ignore scopes in that file.
:::

### Step 2 - Use the KYC methods on your model

There is nothing to register. When the application has booted, the plugin adds these methods to the model of every scope:

| Method | Returns |
|---|---|
| `kycSubmissions()` | all submissions (relation) |
| `latestKycSubmission(?string $type)` | the latest submission (relation) |
| `hasApprovedKyc(?string $type)` | `true` with an approved submission that has not expired |
| `isKycLocked(string $type)` | `true` when the account can no longer submit |
| `kycStatusBadge(?string $type)` | a status badge for Blade views |

`$type` is the scope key, here `affiliate`. If you prefer explicit code, add the `Botble\Kyc\Traits\Kycable` trait to the model instead.

### Step 3 - Add the routes

The built-in submission routes accept only the scopes shipped with the plugin. Register the same four routes for yours, behind your own guard:

```php
use Botble\Kyc\Http\Controllers\Customers\SubmissionController;
use Illuminate\Support\Facades\Route;

Route::prefix('account')
    ->middleware(['web', 'auth:affiliate', 'kyc.enabled'])
    ->name('affiliate.kyc.')
    ->group(function (): void {
        Route::get('kyc/{subjectKey}', [SubmissionController::class, 'index'])
            ->where('subjectKey', 'affiliate')->middleware('throttle:30,1')->name('index');
        Route::get('kyc/{subjectKey}/locked', [SubmissionController::class, 'locked'])
            ->where('subjectKey', 'affiliate')->middleware('throttle:30,1')->name('locked');
        Route::post('kyc/{subjectKey}', [SubmissionController::class, 'store'])
            ->where('subjectKey', 'affiliate')->middleware('throttle:5,1')->name('store');
        Route::get('kyc/{subjectKey}/export', [SubmissionController::class, 'export'])
            ->where('subjectKey', 'affiliate')->middleware('throttle:10,60')->name('export');
    });
```

Keep the `account/kyc/{subjectKey}` path: the plugin builds its own links and redirects to that URL.

### Step 4 - Turn the scope on

The scope works only while its `enabled_setting` is on. Add a checkbox for it to a settings page of your plugin, or set it once:

```php
setting()->set('kyc_affiliate_enabled', true)->save();
```

### Step 5 - Add the dashboard link

```blade
@if (setting('kyc_affiliate_enabled'))
    <a href="{{ route('affiliate.kyc.index', 'affiliate') }}">
        {{ trans('plugins/kyc::kyc.name') }}
    </a>
@endif
```

## Adding new document types

Extend `KycDocumentTypeEnum` by creating a child class:

```php
namespace App\Enums;

use Botble\Kyc\Enums\KycDocumentTypeEnum as BaseEnum;

class MyKycDocumentTypeEnum extends BaseEnum
{
    public const TRADE_LICENCE = 'trade_licence';
    public const PROOF_OF_ADDRESS = 'proof_of_address';
}
```

Then set the document types of the scope in the `boot()` method of your service provider:

```php
config(['plugins.kyc.subjects.customer.required_documents' => [
    'passport',
    'national_id',
    'trade_licence',      // ← new
    'proof_of_address',   // ← new
]]);
```

Because the plugin's validation rule uses `Rule::in(array_keys(KycDocumentTypeEnum::labels()))`, you must also rebind the validator's request class OR add a custom validator via Laravel's container:

```php
$this->app->bind(
    \Botble\Kyc\Http\Requests\StoreKycSubmissionRequest::class,
    \App\Http\Requests\MyStoreKycSubmissionRequest::class,
);
```

Your custom request extends the plugin's and overrides `rules()` to accept the new types.

Finally, add translation keys in `resources/lang/{locale}/kyc.php → enums.kyc_document_types.trade_licence`.

## Custom notification channels

Notifications extend Laravel's `Notification` class and route through the `mail` channel by default. To add Slack, Vonage, or Discord:

### Step 1 — Override the subject model's `routeNotificationForChannel`

If you're routing to Slack:

```php
public function routeNotificationForSlack($notification): string
{
    return $this->slack_webhook_url;
}
```

### Step 2 — Extend the plugin's notification class

```php
namespace App\Notifications;

use Botble\Kyc\Notifications\KycSubmissionApprovedNotification as BaseNotification;

class MyKycApprovedNotification extends BaseNotification
{
    public function via($notifiable): array
    {
        return ['mail', 'slack'];
    }

    public function toSlack($notifiable)
    {
        // Build a SlackMessage here
    }
}
```

### Step 3 — Bind your subclass

```php
$this->app->bind(
    \Botble\Kyc\Notifications\KycSubmissionApprovedNotification::class,
    \App\Notifications\MyKycApprovedNotification::class,
);
```

## Overriding blade views

Publish the views:

```bash
php artisan vendor:publish --tag=kyc-views
```

Customised views are loaded from `resources/views/vendor/plugins/kyc/` before the plugin's own views. The standalone layout (`layouts/standalone.blade.php`) can also be overridden.

::: warning
If you override a view, you own it — future plugin upgrades won't touch your copy. Track upstream changes manually.
:::

## Custom approval logic

To reject submissions automatically when they fail a third-party check (e.g. IDNow, Onfido), listen to `KycSubmitted` and reject the submission yourself (the plugin has no review service class):

```php
use Botble\Kyc\Events\KycSubmitted;

public function handle(KycSubmitted $event): void
{
    $result = app(OnfidoClient::class)->verify($event->submission);

    if ($result->isRejected()) {
        $event->submission->forceFill([
            'status' => \Botble\Kyc\Enums\KycStatusEnum::REJECTED,
            'reviewed_at' => now(),
            'review_note' => 'Auto-rejected by Onfido: ' . $result->reason,
        ])->save();

        event(new \Botble\Kyc\Events\KycRejected($event->submission));
    }
}
```

## Next step

- [Routes Reference](./routes.md) — full route list
- [Webhook Schema](./webhooks.md) — outgoing webhook format
