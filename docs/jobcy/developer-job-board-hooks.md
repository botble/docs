---
title: Job Board hooks
description: Filters and actions for extending the Job Board plugin from your own plugin, without editing core files.
---

# Job Board hooks

Job Board 1.4.0 adds filters and actions you can hook from your own plugin. With them you can hide jobs or companies, restrict packages and coupons, react to purchases and application changes, add fields to the API, and print your own HTML on job and company pages. You do this without editing Job Board files, so updates do not overwrite your work.

This page lists every hook, the rules they follow, and two complete recipes. It assumes you know how to write a Botble plugin; see [Filters](/cms/filters) and [Actions](/cms/actions) for the basics.

::: tip Applies to
Jobcy, Jobzilla and JobBox with Job Board 1.4.0 or later. Every hook name is also a PHP constant, defined in `platform/plugins/job-board/helpers/constants.php`. Use the constant, not the string.
:::

## Registering a hook

Register hooks in your plugin's service provider, in `boot()`. **Always pass the priority and the number of arguments.** The core default is 1 argument, and your callback then only receives the first one.

```php
use Botble\JobBoard\Models\Job;
use Illuminate\Database\Eloquent\Builder;

public function boot(): void
{
    // Filter: priority 20, 2 arguments (the query and the context).
    add_filter(JOB_BOARD_FILTER_PUBLIC_JOBS_QUERY, function (Builder $query, array $context) {
        return $query->where('jb_jobs.is_featured', true);
    }, 20, 2);

    // Action: priority 20, 3 arguments.
    add_action(JOB_BOARD_ACTION_EMPLOYER_JOB_SAVED, function (Job $job, $account, array $context): void {
        // ...
    }, 20, 3);
}
```

## Rules every hook follows

- **The last argument is always `array $context`.** It is never null. Optional values are keys inside it, and new data is only ever added as new keys, so your callback keeps working after updates.
- **No listener, no change.** Job Board checks for listeners first. When nothing is hooked, pages, queries and output are exactly as before.
- **Query filters can only narrow.** `JOB_BOARD_FILTER_PUBLIC_JOBS_QUERY` and `JOB_BOARD_FILTER_PUBLIC_COMPANIES_QUERY` give you a nested query. Whatever you add is combined with `AND` with Job Board's own rules, so an `orWhere` cannot bring back hidden records. Joins and `orderBy` added there are ignored.
- **Actions run after the database commit**, at most once, and synchronously. If your listener throws, the exception is reported to the log and the save or payment still succeeds. Keep listeners fast and idempotent, and queue heavy work.
- **Privacy flags.** Hooks that receive a job or a record also receive the privacy decision Job Board already made: `shows_company` on job pages, `view` in the API. Respect them (see below).
- **Escape your HTML.** HTML slots print what you return as is. Escape every value with `e()`.

## Filters

| Constant | Arguments (count) | Return |
|---|---|---|
| `JOB_BOARD_FILTER_PUBLIC_JOBS_QUERY` | `Builder $query, array $context` (2) | `Builder` |
| `JOB_BOARD_FILTER_COMPANY_IS_PUBLICLY_VISIBLE` | `bool $visible, Company $company, array $context` (3) | `bool` |
| `JOB_BOARD_FILTER_PUBLIC_COMPANIES_QUERY` | `Builder $query, array $context` (2) | `Builder` |
| `JOB_BOARD_FILTER_COUPON_IS_APPLICABLE` | `bool $applicable, Coupon $coupon, Package $package, array $context` (4) | `bool` |
| `JOB_BOARD_FILTER_PACKAGE_IS_PURCHASABLE` | `bool $purchasable, Package $package, array $context` (3) | `bool` |
| `JOB_BOARD_FILTER_JOB_SLUG_SOURCE` | `string $source, Job $job, array $context` (3) | `string` |
| `JOB_BOARD_FILTER_APPLICATION_STATUS_COLOR` | `string $color, string $status, array $context` (3) | Tabler colour name |
| `JOB_BOARD_FILTER_APPLICATION_META_BOXES` | `array $metaBoxes, JobApplication $application, array $context` (3) | `array` |
| `JOB_BOARD_FILTER_API_RESOURCE_DATA` | `array $data, JsonResource $resource, array $context` (3) | `array` |
| `JOB_BOARD_FILTER_JOB_BEFORE_COMPANY_BOX` | `?string $html, Job $job, array $context` (3) | HTML or null |
| `JOB_BOARD_FILTER_JOB_AFTER_COMPANY_BOX` | `?string $html, Job $job, array $context` (3) | HTML or null |
| `JOB_BOARD_FILTER_JOB_AFTER_DESCRIPTION` | `?string $html, Job $job, array $context` (3) | HTML or null |
| `JOB_BOARD_FILTER_COMPANY_AFTER_DESCRIPTION` | `?string $html, Company $company, array $context` (3) | HTML or null |
| `JOB_BOARD_FILTER_CANDIDATE_MENU_ITEMS` | `array $items, Account $account, array $context` (3) | `array` |
| `JOB_BOARD_FILTER_JOB_COMPANY_BOX_INFO` | `?string $html, Job $job, array $context` (3) | HTML or null |
| `JOB_BOARD_FILTER_JOB_ALERT_RECIPIENTS_QUERY` | `Builder $query, Job $job, array $context` (3) | `Builder` |
| `JOB_BOARD_FILTER_JOB_COMPANY_BOX_TAGLINE` | `string $tagline, Company $company, array $context` (3) | `string` (plain text) |

### Public jobs query

`JOB_BOARD_FILTER_PUBLIC_JOBS_QUERY` hides jobs from visitors: job lists and search, the job page, the apply form, the API, related jobs, the sitemap and the candidate's saved jobs. A hidden job's page returns 404. The employer's own job list in the dashboard and the admin panel are never filtered.

Context keys:

- `context`: where the query runs, one of `list`, `detail`, `apply`, `related`, `sitemap`, `saved` (the candidate's saved jobs, web and API)
- `filters`: the search filters (list only)
- `params`: the query parameters (list only)

```php
add_filter(JOB_BOARD_FILTER_PUBLIC_JOBS_QUERY, function (Builder $query, array $context) {
    // Hide jobs of companies that are not verified, everywhere on the public site.
    return $query->whereHas('company', fn (Builder $company) => $company->where('is_verified', true));
}, 20, 2);
```

Use table-qualified column names (`jb_jobs.id`), since some callers join other tables.

### Company visibility

Two filters decide whether a company is public. Hook both so that the company page, the company lists and the job pages agree:

- `JOB_BOARD_FILTER_COMPANY_IS_PUBLICLY_VISIBLE` answers for one company. It also decides whether a job shows its company box and link (`$job->has_company_profile`), and whether candidates can review the company. The context is empty for now.
- `JOB_BOARD_FILTER_PUBLIC_COMPANIES_QUERY` narrows the company lists and searches. The context is empty for now.

```php
use Botble\JobBoard\Models\Company;

add_filter(JOB_BOARD_FILTER_COMPANY_IS_PUBLICLY_VISIBLE, function (bool $visible, Company $company) use ($hidden) {
    return $visible && ! in_array($company->getKey(), $hidden);
}, 20, 3);

add_filter(JOB_BOARD_FILTER_PUBLIC_COMPANIES_QUERY, function (Builder $query) use ($hidden) {
    return $query->whereNotIn('jb_companies.id', $hidden);
}, 20, 2);
```

The single-company filter runs once per job card. **Memoise your answer per request**; never run a query on each call. After you change which companies are visible, call `JobBoardHelper::flushCompanyVisibilityCaches()` so cached shortcodes are rebuilt. The approval email sent to employers ignores this filter and uses the built-in rule.

### Coupons

`JOB_BOARD_FILTER_COUPON_IS_APPLICABLE` runs every time a coupon is checked against a package: when the employer applies it, on the checkout page, and in the final check at checkout. Return false to refuse it. The employer sees the "coupon is not valid for this package" message.

Context keys: `account` (?Account), `company` (?Company, the company of a company visibility package).

```php
use Botble\JobBoard\Models\Coupon;
use Botble\JobBoard\Models\Package;

add_filter(JOB_BOARD_FILTER_COUPON_IS_APPLICABLE, function (bool $applicable, Coupon $coupon, Package $package, array $context) {
    // The WELCOME coupon is for accounts created in the last 30 days.
    return $applicable && ($coupon->code !== 'WELCOME' || $context['account']?->created_at?->gt(now()->subDays(30)));
}, 20, 4);
```

### Packages

`JOB_BOARD_FILTER_PACKAGE_IS_PURCHASABLE` decides whether an employer may buy a package. Return false and the package shows "Not available" with a disabled button, subscribing is refused, the API refuses it, and the final checkout check refuses the payment.

Context keys:

- `account` (?Account)
- `company` (?Company): set when the employer buys a company visibility package for a company, and at checkout
- `stage`: one of `list`, `subscribe`, `checkout`, `api`

```php
add_filter(JOB_BOARD_FILTER_PACKAGE_IS_PURCHASABLE, function (bool $purchasable, Package $package, array $context) {
    // Some packages (IDs from your plugin's config) are for employers with a verified company.
    if (! in_array($package->getKey(), config('my-plugin.verified_only_packages', []))) {
        return $purchasable;
    }

    return $purchasable && $context['account']?->companies()->where('is_verified', true)->exists();
}, 20, 3);
```

The built-in "purchase limit per account" still applies first. The filter is not called when a payment is credited, so a purchase the employer already paid for is always granted.

### Job URL source

`JOB_BOARD_FILTER_JOB_SLUG_SOURCE` changes the text a job's URL is built from. Job Board still turns your text into a slug and adds `-2`, `-3` when it is taken. See [Job URL format](./usage-job-url-format) for the built-in options.

Context keys:

- `locale`: the language of the URL, `''` for the default language
- `shows_company` (bool): false for anonymous jobs
- `company_name`: the company name, `''` when it is not shown
- `mode`: the configured format, `title` or `company`

```php
add_filter(JOB_BOARD_FILTER_JOB_SLUG_SOURCE, function (string $source, Job $job, array $context) {
    // Add the career level: "senior-php-developer" becomes "senior-php-developer-experienced".
    return trim($source . ' ' . $job->careerLevel?->name);
}, 20, 3);
```

Return the same text for the same job, or URLs change on every save. **Anonymous jobs are protected:** when `shows_company` is false and your text contains the company name, Job Board ignores it and uses its own. The filter does not run for CSV import, demo data, or URLs typed by hand in the admin panel.

### Application status colour

`JOB_BOARD_FILTER_APPLICATION_STATUS_COLOR` sets the badge colour of an application status, including statuses you add (see recipe 1). Return a Tabler colour: `blue`, `azure`, `indigo`, `purple`, `pink`, `red`, `orange`, `yellow`, `lime`, `green`, `teal`, `cyan`, `secondary`, `success`, `warning`, `danger` or `info`. The context is empty for now.

The status badge also goes through the core `BASE_FILTER_ENUM_HTML` filter, like every other enum, so you can replace its whole HTML.

### Application meta boxes

`JOB_BOARD_FILTER_APPLICATION_META_BOXES` adds boxes to the application page, in the admin panel and in the employer dashboard. Return the meta box array, keyed by box ID, each with a `title` and `content`. Save their fields with the `JOB_BOARD_ACTION_APPLICATION_SAVED` action.

Context keys: `form` (the form object), `side` (`admin` or `employer`).

```php
use Botble\JobBoard\Models\JobApplication;

add_filter(JOB_BOARD_FILTER_APPLICATION_META_BOXES, function (array $boxes, JobApplication $application, array $context) {
    return $boxes + ['pipeline_tags' => [
        'title' => 'Tags',
        'content' => view('pipeline::tags-box', ['application' => $application])->render(),
    ]];
}, 20, 3);
```

`content` is printed as is: escape every value in your view with `{{ }}` or `e()`.

### API resources

`JOB_BOARD_FILTER_API_RESOURCE_DATA` changes the JSON of the mobile app API for jobs, companies, accounts, candidate profiles, reviews and applications.

Context keys:

- `request`: the HTTP request
- `view`: the privacy decision Job Board made for this response:
  - `public`: the full public data
  - `public_restricted`: Job Board withheld something. An anonymous job's company, a hidden company's details, company details hidden from guests, or a candidate's contact details.
  - `owner`: the viewer manages the record: the company's employers and admins, or the job's employers for an application
  - `self`: the viewer's own profile or own application

::: warning
The whole model is in `$resource->resource`, including what Job Board withheld. Branch on `view`, and only add private data when it is `owner` or `self`.
:::

```php
use Botble\JobBoard\Http\Resources\JobApplicationResource;
use Illuminate\Http\Resources\Json\JsonResource;

add_filter(JOB_BOARD_FILTER_API_RESOURCE_DATA, function (array $data, JsonResource $resource, array $context) {
    if ($resource instanceof JobApplicationResource && in_array($context['view'], ['owner', 'self'], true)) {
        $data['tags'] = $resource->resource->getMetaData('pipeline_tags', true) ?: [];
    }

    return $data;
}, 20, 3);
```

The array may hold nested resources and missing values, so only add or remove keys; do not assume every value is plain.

### Job and company page slots

These filters print your HTML on the job page and the company page, in every theme. Your callback receives the HTML so far, an empty string when no other plugin added anything: append to it and return it.

| Constant | Position |
|---|---|
| `JOB_BOARD_FILTER_JOB_AFTER_DESCRIPTION` | after the job description |
| `JOB_BOARD_FILTER_JOB_BEFORE_COMPANY_BOX` | above the company box in the sidebar |
| `JOB_BOARD_FILTER_JOB_COMPANY_BOX_INFO` | inside the company box, after the company details (only when the box shows the company) |
| `JOB_BOARD_FILTER_JOB_AFTER_COMPANY_BOX` | below the company box |
| `JOB_BOARD_FILTER_COMPANY_AFTER_DESCRIPTION` | on the company page, after the company description |

Job slots get one context key, `shows_company` (bool). It is false for anonymous jobs and for companies without a public profile. **Never print company data when it is false**, or you reveal who posted an anonymous job. The company slot gets an empty context.

```php
add_filter(JOB_BOARD_FILTER_JOB_COMPANY_BOX_INFO, function (?string $html, Job $job, array $context) {
    $field = $job->company->getMetaData('field_of_activity', true);

    if (! $context['shows_company'] || ! $field) {
        return $html;
    }

    return $html . '<p class="text-muted">' . e($field) . '</p>';
}, 20, 3);
```

In JobBox, an anonymous job has no sidebar; it gets one when a listener is hooked to the "before" or "after" company box slot.

### Company tagline on the job page

`JOB_BOARD_FILTER_JOB_COMPANY_BOX_TAGLINE` changes the short line under the company name in the job page company box: "Since 2010" by default, or an empty string when the company has no founding year. Return plain text, not HTML: the theme escapes it. Return an empty string to hide the line. The context has one key, `job`. Only the Jobcy theme has this line; JobZilla and JobBox do not call the filter.

```php
use Botble\JobBoard\Models\Company;

add_filter(JOB_BOARD_FILTER_JOB_COMPANY_BOX_TAGLINE, function (string $tagline, Company $company) {
    // Show the company's sector instead of its founding year, when it has one.
    return $company->getMetaData('sector', true) ?: $tagline;
}, 20, 3);
```

### Candidate menu

`JOB_BOARD_FILTER_CANDIDATE_MENU_ITEMS` adds links to the job seeker's menus, after the built-in items: the account sidebar and the account menu in the header (desktop dropdown and mobile menu). Each item is an array:

- `key`: a unique key
- `label`: the text (escaped by the theme)
- `url`: the link (escaped by the theme)
- `icon`: a [Tabler icon](/cms/icons) name such as `ti ti-tag`, or null
- `active` (bool): highlights the item on its own page

Items without a label or URL are skipped. Employer accounts never see these items. The header menus show the label only, without the icon or the active state, like the built-in items there. The context is empty for now.

```php
use Botble\JobBoard\Models\Account;

add_filter(JOB_BOARD_FILTER_CANDIDATE_MENU_ITEMS, function (array $items, Account $account) {
    $items[] = [
        'key' => 'job-alerts',
        'label' => __('Job alerts'),
        'url' => route('job-alerts.index'),
        'icon' => 'ti ti-bell',
        'active' => request()->routeIs('job-alerts.*'),
    ];

    return $items;
}, 20, 3);
```

### Job alert recipients

When a job is published, Job Board emails the job seekers whose favourite skills or tags match it. `JOB_BOARD_FILTER_JOB_ALERT_RECIPIENTS_QUERY` narrows that list. The listener gets a fresh nested query on the matching accounts (`jb_accounts`), ANDed with the match, so it can only remove recipients. Joins and `orderBy` are ignored.

The alert is sent from a queued listener, where nobody is signed in: decide per account in SQL, not with `auth()`. Context keys: `shows_company` (bool, false for an anonymous job).

Alerts go out only for a job the public can see: approved, published and not expired. A job approved while still a draft gets its alerts when the employer first publishes it, from the dashboard or the API. Reopening a closed job sends none.

```php
use Botble\JobBoard\Models\Job;
use Illuminate\Database\Eloquent\Builder;

add_filter(JOB_BOARD_FILTER_JOB_ALERT_RECIPIENTS_QUERY, function (Builder $query, Job $job) {
    // Members-only jobs are announced to members only. Membership is your plugin's own model.
    if ($job->getMetaData('members_only', true)) {
        $query->whereIn('jb_accounts.id', Membership::query()->where('expires_at', '>', now())->select('account_id'));
    }

    return $query;
}, 20, 3);
```

## Actions

| Constant | Arguments (count) |
|---|---|
| `JOB_BOARD_ACTION_PACKAGE_PURCHASE_CREDITED` | `Account $account, Package $package, array $context` (3) |
| `JOB_BOARD_ACTION_APPLICATION_STATUS_CHANGED` | `JobApplication $application, string $from, string $to, array $context` (4) |
| `JOB_BOARD_ACTION_EMPLOYER_JOB_SAVED` | `Job $job, Account $account, array $context` (3) |
| `JOB_BOARD_ACTION_APPLICATION_SAVED` | `JobApplication $application, array $context` (2) |

### Package purchase credited

`JOB_BOARD_ACTION_PACKAGE_PURCHASE_CREDITED` fires once when a package purchase is credited to an employer: a paid purchase after the payment is confirmed, or a free package claim.

Context keys:

- `payment` (?Payment): null for a free claim
- `is_free` (bool)
- `amount` (float): the price paid, after the coupon
- `company` (?Company) and `visible_until` (?Carbon): for a company visibility package
- `redemption` (?PackageRedemption): the stored purchase record

Job Board never takes credits back on a refund, and there is no "uncredited" action. If your plugin grants something on purchase, listen to the payment plugin's `PAYMENT_ACTION_PAYMENT_REFUND_UPDATED` action and look the purchase up in `jb_package_redemptions` by `payment_id`. This action is not proof of payment on its own: check `is_free` before granting paid benefits.

### Application status changed

`JOB_BOARD_ACTION_APPLICATION_STATUS_CHANGED` fires when an application's status really changes, on every path: the admin form, admin and employer bulk changes, the employer dashboard and the API. `$from` and `$to` are status values such as `pending` and `checked`.

Context keys: `actor` (the user or account who made the change, or null), `side` (`admin`, `employer` or `api`).

```php
add_action(JOB_BOARD_ACTION_APPLICATION_STATUS_CHANGED, function (JobApplication $application, string $from, string $to, array $context): void {
    if ($to === 'interviewing') {
        // Notify the candidate, log it, sync it to your ATS...
    }
}, 20, 4);
```

Your listener may save the application again; it does not fire the action a second time.

### Employer job saved

`JOB_BOARD_ACTION_EMPLOYER_JOB_SAVED` fires when an employer creates or updates a job in the dashboard or through the API, after everything else is saved. Use it to save the fields you added to the employer job form with `Fronts\JobForm::extend()`.

Context keys: `created` (bool), `request` (the HTTP request), `source` (`dashboard` or `api`).

It does not fire when an employer renews a job (only the expiry date changes) or saves a translation.

```php
use Botble\Base\Facades\MetaBox;
use Botble\JobBoard\Models\Account;

add_action(JOB_BOARD_ACTION_EMPLOYER_JOB_SAVED, function (Job $job, Account $account, array $context): void {
    $data = validator($context['request']->only('remote_policy'), [
        'remote_policy' => ['nullable', 'in:onsite,hybrid,remote'],
    ])->validate();

    MetaBox::saveMetaBoxData($job, 'remote_policy', $data['remote_policy'] ?? null);
}, 20, 3);
```

The request data is not validated for your fields: validate it yourself. Store your data as meta data or in your own table; **never add your columns to `Job::$fillable`**, because the employer form fills every fillable column it receives. The action does not fire for translations or for admin saves; admin saves fire the core `UpdatedContentEvent` and `CreatedContentEvent` events.

### Application saved

`JOB_BOARD_ACTION_APPLICATION_SAVED` fires after an admin or an employer saves an application, once Job Board has checked they may edit it. It is the safe place to save your meta box fields: you need no route of your own.

Context keys: `request` (the HTTP request), `side` (`admin` or `employer`), `actor` (the user or account).

## Hooks that already existed

You can also use these, with no change in Job Board:

- **Extra application statuses:** core `BASE_FILTER_ENUM_ARRAY` and `BASE_FILTER_ENUM_LABEL` on `JobApplicationStatusEnum` (see recipe 1).
- **Extra package types:** the same enum filters on the package type enum. New types appear in the admin form, but they get no purchase flow.
- **Applicant tables:** `Botble\JobBoard\Tables\Fronts\ApplicantTable::extend()` for the employer dashboard and `Botble\JobBoard\Tables\JobApplicationTable::extend()` for the admin panel. Since 1.4.0, filters and bulk changes work in the employer dashboard too, and the employer table has a built-in status filter and status bulk change. Both tables also go through the core `BASE_FILTER_TABLE_QUERY` filter.
- **Employer job form:** `Botble\JobBoard\Forms\Fronts\JobForm::extend()`, saved with `JOB_BOARD_ACTION_EMPLOYER_JOB_SAVED`.
- **Employer dashboard menu:** `DashboardMenu::for('account')->beforeRetrieving(...)`. The menu is cached for 3 hours per user when the admin menu cache is on.
- **Content events:** `CreatedContentEvent` and `UpdatedContentEvent` fire on admin and employer job saves, including the API job update.
- **Job page render:** core `BASE_ACTION_PUBLIC_RENDER_SINGLE`.
- **Job Board events** (Laravel events, listen with `Event::listen()`):
  - `Botble\JobBoard\Events\JobAppliedEvent` (`$event->jobApplication`, `$event->job`): a new application, from the website or the API.
  - `Botble\JobBoard\Events\JobPublishedEvent` (`$event->job`): a job is approved: created by the admin, or by an employer (dashboard or API) when approval is off, or approved by the admin later. It also fires when an approved draft is first published. Job alert emails are sent from it, for public jobs only.
  - `Botble\JobBoard\Events\EmployerPostedJobEvent` (`$event->job`): an employer's job becomes published, in the dashboard or through the API. The admin gets the "new job posted" email from it. Use `$event->job->author` for the employer.
  - `Botble\JobBoard\Events\AdminApprovedJobEvent` (`$event->job`) and `AdminApprovedCompanyEvent` (`$event->company`): an admin approves a job or a company.

## Known limits

- The jobs query filter does not change job counts: category counts, `get_latest_jobs()` and `activeJobs` counts may still include a job you hide. The job is gone from every list and its page returns 404.
- Job alert emails do not go through the jobs query filter, which decides for a visitor. Use `JOB_BOARD_FILTER_JOB_ALERT_RECIPIENTS_QUERY` to choose who gets the alert.
- Theme slots are not in child themes that copied the job or company view before Job Board 1.4.0. Copy the `@include('plugins/job-board::themes.partials.hook-slot', ...)` lines from the parent theme into your copy.
- Candidate lists and searches have no query hook yet.

## Recipe 1: applicant statuses and tags

A plugin that adds an "Interviewing" status, tags on applications, and both in the API.

```php
use Botble\Base\Facades\MetaBox;
use Botble\JobBoard\Enums\JobApplicationStatusEnum;
use Botble\JobBoard\Http\Resources\JobApplicationResource;
use Botble\JobBoard\Models\JobApplication;
use Botble\JobBoard\Tables\Fronts\ApplicantTable;
use Botble\Table\BulkChanges\TextBulkChange;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Http\Resources\Json\JsonResource;

public function boot(): void
{
    // 1. The status: value, label and badge colour.
    add_filter(BASE_FILTER_ENUM_ARRAY, function (array $values, string $class) {
        if ($class === JobApplicationStatusEnum::class) {
            $values['INTERVIEWING'] = 'interviewing';
        }

        return $values;
    }, 20, 2);

    // A new value has no translation, so the label filter receives the raw value.
    add_filter(BASE_FILTER_ENUM_LABEL, function (?string $label, string $class) {
        return $class === JobApplicationStatusEnum::class && $label === 'interviewing' ? __('Interviewing') : $label;
    }, 20, 2);

    add_filter(JOB_BOARD_FILTER_APPLICATION_STATUS_COLOR, function (string $color, string $status) {
        return $status === 'interviewing' ? 'purple' : $color;
    }, 20, 3);

    // The status now appears in the admin and employer forms, and in the employer table's
    // status filter and status bulk change, with no other code.

    // 2. Tags: a box on the application page, saved when the application is saved.
    add_filter(JOB_BOARD_FILTER_APPLICATION_META_BOXES, function (array $boxes, JobApplication $application) {
        return $boxes + ['pipeline_tags' => [
            'title' => __('Tags'),
            'content' => view('pipeline::tags-box', ['application' => $application])->render(),
        ]];
    }, 20, 3);

    add_action(JOB_BOARD_ACTION_APPLICATION_SAVED, function (JobApplication $application, array $context): void {
        $tags = validator($context['request']->only('pipeline_tags'), [
            'pipeline_tags' => ['nullable', 'string', 'max:255'],
        ])->validate()['pipeline_tags'] ?? '';

        MetaBox::saveMetaBoxData($application, 'pipeline_tags', array_values(array_filter(array_map('trim', explode(',', $tags)))));
    }, 20, 2);

    // 3. A tag filter in the employer applicant table.
    ApplicantTable::extend(function (ApplicantTable $table): void {
        $table
            ->addFilters([TextBulkChange::make()->name('pipeline_tag')->title(__('Tag'))])
            ->onFilterQuery(function ($query, string $key, string $operator, ?string $value) {
                if ($key !== 'pipeline_tag' || ! $value) {
                    return null; // Job Board applies its own filters.
                }

                return $query->whereHas('metadata', fn (Builder $meta) => $meta
                    ->where('meta_key', 'pipeline_tags')
                    ->where('meta_value', 'LIKE', '%' . json_encode($value) . '%'));
            });
    });

    // 4. React to status changes.
    add_action(JOB_BOARD_ACTION_APPLICATION_STATUS_CHANGED, function (JobApplication $application, string $from, string $to, array $context): void {
        if ($to === 'interviewing') {
            // Send the candidate an interview invitation.
        }
    }, 20, 4);

    // 5. Tags in the API, for the employer and the candidate only.
    add_filter(JOB_BOARD_FILTER_API_RESOURCE_DATA, function (array $data, JsonResource $resource, array $context) {
        if ($resource instanceof JobApplicationResource && in_array($context['view'], ['owner', 'self'], true)) {
            $data['tags'] = $resource->resource->getMetaData('pipeline_tags', true) ?: [];
        }

        return $data;
    }, 20, 3);
}
```

Meta data is stored as JSON, so the tag filter matches the tag in quotes. `pipeline::tags-box` is your own view: a text input named `pipeline_tags`, with the current tags printed through `{{ }}`.

## Recipe 2: paid company visibility as a plugin

A plugin that hides companies until they buy a visibility package, with its own rules. Job Board's built-in [company visibility packages](./usage-company-visibility) do this already; use this recipe when you need different rules.

```php
use Botble\JobBoard\Facades\JobBoardHelper;
use Botble\JobBoard\Models\Account;
use Botble\JobBoard\Models\Company;
use Botble\JobBoard\Models\Package;
use Botble\JobBoard\Models\PackageRedemption;
use Botble\Payment\Models\Payment;
use Illuminate\Database\Eloquent\Builder;

public function boot(): void
{
    // 1. Hide unpaid companies. The single-company answer is memoised per request.
    add_filter(JOB_BOARD_FILTER_COMPANY_IS_PUBLICLY_VISIBLE, function (bool $visible, Company $company) {
        return $visible && in_array($company->getKey(), $this->paidCompanyIds());
    }, 20, 3);

    add_filter(JOB_BOARD_FILTER_PUBLIC_COMPANIES_QUERY, function (Builder $query) {
        return $query->whereIn('jb_companies.id', $this->paidCompanyIds());
    }, 20, 2);

    // 2. One visibility package per company.
    add_filter(JOB_BOARD_FILTER_PACKAGE_IS_PURCHASABLE, function (bool $purchasable, Package $package, array $context) {
        $company = $context['company'];

        return $purchasable && ! ($this->isVisibilityPackage($package) && $company && in_array($company->getKey(), $this->paidCompanyIds()));
    }, 20, 3);

    // 3. Record the purchase, then refresh the caches.
    add_action(JOB_BOARD_ACTION_PACKAGE_PURCHASE_CREDITED, function (Account $account, Package $package, array $context): void {
        if (! $this->isVisibilityPackage($package) || ! $context['company'] || $context['is_free']) {
            return;
        }

        $this->recordPaidCompany($context['company'], $context['payment']);

        JobBoardHelper::flushCompanyVisibilityCaches();
    }, 20, 3);

    // 4. Take it back on refund.
    add_action(PAYMENT_ACTION_PAYMENT_REFUND_UPDATED, function (array $data): void {
        $paymentId = Payment::query()->where('charge_id', $data['charge_id'] ?? null)->value('id');
        $redemption = $paymentId ? PackageRedemption::query()->where('payment_id', $paymentId)->first() : null;

        if ($redemption) {
            $this->forgetPaidCompanyFor($redemption);

            JobBoardHelper::flushCompanyVisibilityCaches();
        }
    }, 20, 1);
}
```

`paidCompanyIds()`, `isVisibilityPackage()`, `recordPaidCompany()` and `forgetPaidCompanyFor()` are your plugin's own methods, backed by your own table. Cache `paidCompanyIds()` for the request: it runs for every job card.
