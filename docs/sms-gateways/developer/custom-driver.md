---
title: Custom SMS Driver
description: Register a third-party SMS provider by extending AbstractSmsDriver and wiring the smsg_driver_register filter hook.
---

# Custom SMS Driver

Extend SMS Gateways with a third-party provider by subclassing `Botble\SmsGateways\AbstractSmsDriver` and registering a factory through the `smsg_driver_register` filter hook.

## Contract

Every driver implements `Botble\SmsGateways\Contracts\SmsDriverContract`. The abstract base class `AbstractSmsDriver` wraps error catching, logging, and the `SmsDeliveryLog` write for you — subclasses only implement `performSend()`.

```php
abstract protected function performSend(SmsMessageRequest $request): SmsDriverResponse;
```

Additional methods you can override:

| Method | Default | When to override |
|---|---|---|
| `getKey(): string` | *required* | Snake-case identifier (e.g. `my_provider`) |
| `getName(): string` | *required* | Display name for admin UI |
| `getSettingForm(): FormAbstract` | no form | Show the [settings fields](#settings-fields) of your driver |
| `normalizePhoneNumber(string $phone): string` | identity | Convert to provider-expected format |
| `parseWebhook(Request $request): ?SmsStatusResult` | `null` | Map inbound delivery receipts |
| `verifySignature(Request $request, string $raw): bool` | `true` | Validate provider webhook HMAC |
| `supportsInboundReplies(): bool` | `false` | Enable inbound STOP/START parsing |
| `parseInboundReply(Request $request): ?array` | `null` | Return `['phone' => ..., 'keyword' => ..., 'body' => ...]` |

## DTOs

**`SmsMessageRequest`** — dispatched to your driver:

```php
final readonly class SmsMessageRequest
{
    public string $phone;
    public string $body;
    public string $driver;
    public ?string $event;      // e.g. 'order_placed', 'otp_login'
    public ?string $senderId;
    public array $metadata;
    public ?Model $recipient;   // Customer, Vendor, etc.
}
```

**`SmsDriverResponse`** — return from `performSend()`:

```php
final readonly class SmsDriverResponse
{
    public bool $accepted;
    public ?string $providerMessageId;
    public ?string $status;
    public ?float $cost;
    public ?string $currency;
    public array $rawResponse;
    public ?string $errorCode;
    public ?string $errorMessage;
}
```

## Example implementation

```php
<?php

namespace App\SmsDrivers;

use Botble\SmsGateways\AbstractSmsDriver;
use Botble\SmsGateways\DTOs\SmsDriverResponse;
use Botble\SmsGateways\DTOs\SmsMessageRequest;
use Botble\SmsGateways\Services\SmsCredentialEncryptionService;
use Illuminate\Support\Facades\Http;

class MyProviderDriver extends AbstractSmsDriver
{
    public function getKey(): string
    {
        return 'my_provider';
    }

    public function getName(): string
    {
        return 'My Provider';
    }

    protected function performSend(SmsMessageRequest $request): SmsDriverResponse
    {
        $apiKey = SmsCredentialEncryptionService::decrypt((string) setting('smsg_driver_my_provider_api_key', ''));
        $senderId = setting('smsg_driver_my_provider_sender_id');

        $response = Http::asJson()
            ->timeout(15)
            ->post('https://api.myprovider.com/v1/sms', [
                'api_key' => $apiKey,
                'to' => $request->phone,
                'from' => $request->senderId ?? $senderId,
                'body' => $request->body,
            ]);

        if ($response->successful()) {
            return new SmsDriverResponse(
                accepted: true,
                providerMessageId: $response->json('message_id'),
                status: 'sent',
                cost: (float) $response->json('cost'),
                currency: 'USD',
                rawResponse: $response->json() ?? [],
            );
        }

        return new SmsDriverResponse(
            accepted: false,
            providerMessageId: null,
            status: 'failed',
            errorCode: (string) $response->status(),
            errorMessage: $response->json('error.message', 'Unknown provider error'),
            rawResponse: $response->json() ?? [],
        );
    }
}
```

::: tip
The base class's `send()` wraps `performSend()` with try/catch — any `Throwable` you throw is caught, logged as a `failed` delivery row, and converted to an error response. You don't need your own try/catch unless you want custom error mapping.
:::

## Settings fields

Create a form with the fields of your driver:

```php
<?php

namespace App\SmsDrivers;

use Botble\Base\Forms\FieldOptions\OnOffFieldOption;
use Botble\Base\Forms\FieldOptions\TextFieldOption;
use Botble\Base\Forms\Fields\OnOffCheckboxField;
use Botble\Base\Forms\Fields\TextField;
use Botble\Base\Forms\FormAbstract;
use Botble\SmsGateways\Services\SmsCredentialEncryptionService;

class MyProviderSettingForm extends FormAbstract
{
    public function setup(): void
    {
        $this
            ->add(
                'smsg_driver_my_provider_enabled',
                OnOffCheckboxField::class,
                OnOffFieldOption::make()
                    ->label(__('Enable My Provider'))
                    ->value((bool) setting('smsg_driver_my_provider_enabled', false))
            )
            ->add(
                'smsg_driver_my_provider_api_key',
                TextField::class,
                TextFieldOption::make()
                    ->label(__('API Key'))
                    ->value(SmsCredentialEncryptionService::decrypt((string) setting('smsg_driver_my_provider_api_key', '')))
            )
            ->add(
                'smsg_driver_my_provider_sender_id',
                TextField::class,
                TextFieldOption::make()
                    ->label(__('Sender ID'))
                    ->value((string) setting('smsg_driver_my_provider_sender_id', ''))
            );
    }
}
```

Return it from your driver. The settings page shows the fields in the tab of your driver:

```php
use Botble\Base\Forms\FormAbstract;

public function getSettingForm(): FormAbstract
{
    return MyProviderSettingForm::create();
}
```

::: warning Version 1.0.36 and older
These versions ignore `getSettingForm()` for drivers registered in code and show "No settings form registered". Update the plugin to 1.0.37 or later.
:::

- Name every field `smsg_driver_{key}_{field}`. The page saves all fields with your driver's prefix.
- `smsg_driver_{key}_enabled` turns the driver on. Without it the driver stays disabled.
- Fields ending in `_api_key`, `_api_secret`, `_auth_key`, `_auth_token`, `_access_key`, `_secret_key`, `_secret`, `_password` or `_token` are stored encrypted. Read them with `SmsCredentialEncryptionService::decrypt()`.

::: tip No code needed for a simple HTTP API
If the provider only needs one HTTP request per message, create the driver in the admin panel instead. See **SMS Gateways → Custom Drivers**.
:::

## Register via filter hook

Add the filter callback in any service provider's `boot()` method:

```php
use App\SmsDrivers\MyProviderDriver;
use Illuminate\Contracts\Foundation\Application;

public function boot(): void
{
    add_filter('smsg_driver_register', function (array $drivers): array {
        $drivers['my_provider'] = fn (Application $app) => new MyProviderDriver();

        return $drivers;
    });
}
```

The factory receives the Laravel container. Return an instance of your driver keyed by the snake_case identifier — the plugin calls `SmsManager::extend($key, $factory)` on boot.

## Test your driver

1. Rebuild autoload (`composer dump-autoload`) if you added a new namespace.
2. Visit **Admin → SMS Gateways → Settings** — your driver appears in the driver tabs, with its fields.
3. Enable the driver, enter the credentials and click **Save**.
4. Open the **Test SMS** tab, pick your driver, and send a test.
5. Inspect the result in **Admin → SMS Gateways → Delivery Logs**.

## Delivery callbacks (webhooks)

If your provider supports push delivery receipts, override `parseWebhook()` and `verifySignature()`:

```php
public function parseWebhook(Request $request): ?SmsStatusResult
{
    $providerId = (string) $request->input('message_id');

    if ($providerId === '') {
        return null;
    }

    $providerStatus = $request->input('status');

    $status = match ($providerStatus) {
        'delivered' => SmsDeliveryStatusEnum::DELIVERED,
        'failed', 'undelivered' => SmsDeliveryStatusEnum::FAILED,
        default => SmsDeliveryStatusEnum::SENT,
    };

    return new SmsStatusResult(
        providerMessageId: $providerId,
        status: $status,
        errorCode: $request->input('error_code'),
        deliveredAt: $status === SmsDeliveryStatusEnum::DELIVERED ? new \DateTimeImmutable() : null,
        rawWebhook: $request->all(),
    );
}

public function verifySignature(Request $request, string $rawBody): bool
{
    $secret = SmsCredentialEncryptionService::decrypt((string) setting('smsg_driver_my_provider_webhook_secret', ''));
    $signature = (string) $request->header('X-MyProvider-Signature');

    if ($secret === '' || $signature === '') {
        return false;
    }

    return hash_equals(hash_hmac('sha256', $rawBody, $secret), $signature);
}
```

Add a field named `smsg_driver_my_provider_webhook_secret` to the settings form for the secret, in the same way as the API key above.

The plugin has callback routes only for its built-in drivers, so register one for yours. The `smsg.webhook_signature` middleware calls your `verifySignature()` before the request reaches the route:

```php
use Botble\SmsGateways\Contracts\Factory;
use Botble\SmsGateways\Models\SmsDeliveryLog;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;

Route::post('sms-gateways/webhooks/my-provider', function (Request $request, Factory $sms) {
    $result = $sms->driver('my_provider')->parseWebhook($request);

    if ($result) {
        SmsDeliveryLog::query()
            ->where('driver', 'my_provider')
            ->where('provider_message_id', $result->providerMessageId)
            ->first()
            ?->update([
                'status' => $result->status,
                'delivered_at' => $result->deliveredAt,
            ]);
    }

    return response('OK');
})->middleware(['throttle:120,1', 'smsg.webhook_signature:my_provider']);
```

Do not put the route in the `web` middleware group: providers cannot send a CSRF token, and every callback would fail with status 419.

## Custom subject registry

Register new SMS subjects (your own customer model) via the `smsg_subject_register` filter:

```php
add_filter('smsg_subject_register', function (array $subjects): array {
    $subjects['my_subject'] = [
        'model' => \App\Models\MyCustomer::class,
        'guard' => 'my_guard',
        'label' => 'My Custom Subject',
        'enabled_setting' => 'sms_subject_my_subject_enabled',
        'phone_column' => 'phone',
        'default_country' => null,
        'events' => [
            'App\\Events\\OrderPlaced' => ['order_placed', 'transactional'],
        ],
    ];

    return $subjects;
});
```

## Next step

See [Hooks](./hooks.md) for the full list of action/filter hooks, or [Webhook Consumer](./webhook-consumer.md) to process outbound webhooks on the receiving end.
