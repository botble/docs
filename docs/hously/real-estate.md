# Real Estate

::: tip INFO
Go to **Admin** -> **Real Estate** -> **Settings**
:::

![Real Estate](./images/real-estate-1.png)

## General

In general tab, you can see there have some settings: **Unit of square**, **Display view count**, **Review**, ...

![General](./images/real-estate-2.png)

## Currencies

![Currencies](./images/real-estate-3.png)

## Accounts

![Accounts](./images/real-estate-4.png)

## Invoice

![Invoice](./images/real-estate-5.png)

## Virtual tour

Properties and projects can show a 3D or 360° tour on their page.

1. Edit the property or project, in the admin panel or in the agent's dashboard.
2. Paste the share link from your tour provider into **Virtual tour URL**. The link must start with `https://`.
3. Save. Leave the field empty to hide the tour.

Tours from Matterport, Kuula, Momento360, Roundme, CloudPano, Klapty, Panoee, Giraffe360, InsideMaps, Asteroom, EyeSpy360 and Ricoh360 are embedded in the page. Links to other sites show an **Open virtual tour** button that opens in a new tab.

The property and project import and export files have a `virtual_tour_url` column.

To embed tours from another provider, allow its domain in your own plugin or child theme:

```php
add_filter('virtual_tour_allowed_hosts', fn (array $hosts) => [...$hosts, 'tours.example.com']);
```

Only add domains of tour providers you trust, never your own site's domain.

## Referral programme

Accounts can invite others and earn listing credits. Both sides are rewarded when the invited account pays for its first package, not when it signs up.

Go to **Admin** → **Real Estate** → **Settings** → **Accounts** and turn on **Enable referral programme?**, then set:

| Setting | Description |
|---|---|
| **Referrer reward (credits)** | Credits for the account that shared its invite code |
| **Referred reward (credits)** | Credits for the invited account |
| **Max successful referrals per account** | How many referrals one account can be paid for. Blank or 0 means unlimited |

Good to know:

- Changing the rewards does not affect invitations that are already pending.
- An invalid code never blocks a registration. The account is created without the referral.
- Credits appear in the account's transactions like a package purchase.

::: warning Mobile app and API only
The website has no referral page and its registration form has no invite code field. Accounts see their code, share it and enter one through the mobile app or the API: `referral_code` when registering, and `GET /api/v1/referral` for the code and progress.
:::
