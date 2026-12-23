---
title: Contact information
description: Change the phone number, address, email and other contact details in the Nest header, footer and Contact page
---

# Contact information

After installing Nest with the sample data, your store shows sample contact details in several places. Each one is
edited on a different page:

| What you see on the website | Where to change it |
|---|---|
| Phone number in the top bar, next to the main menu and at the bottom of the footer | Theme options, **Hotline** |
| "24/7 Support Center" under the phone number | Theme options, **Hotline subtitle** |
| "Need help? Call Us:" in the top bar | Theme Translations |
| Message in the middle of the top bar | Theme options, **Header messages** |
| Address, phone, email and working hours in the footer | **Site information** widget |
| Copyright text at the bottom of the footer | Theme options, **Copyright** |
| Offices on the Contact page | Theme options, **Contact info boxes** |
| Map on the Contact page | The Contact page content |

## Phone number (hotline)

![Phone number in the Nest header](./images/nest-contact-header.png)

- Go to Admin -> Appearance -> Theme options -> General.
- Change **Hotline**. The text below the number is in **Hotline subtitle**.
- Click **Save Changes**.

![Hotline fields in theme options](./images/nest-hotline-option.png)

Leave **Hotline** empty to hide the number everywhere.

The phone number in the footer column with the address is separate. See [Footer](#footer-address-phone-email-and-working-hours).

## "Need help? Call Us:" text

- Go to Admin -> Settings -> Theme Translations.
- Search for `Need help`.
- Click the text in the right column, type your own text and save.

![Edit the Need help text in Theme Translations](./images/nest-theme-translations-need-help.png)

You can change other fixed texts of the theme the same way. See [Translation](/cms/plugin-translation).

## Header messages

The rotating messages in the middle of the top bar are in Admin -> Appearance -> Theme options -> Header messages. Each
message has an icon, a text, a link and a link text. Remove all of them to hide this area.

## Footer: address, phone, email and working hours

![Site information in the footer](./images/nest-footer-site-information.png)

- Go to Admin -> Appearance -> Widgets.
- In **Footer sidebar**, click **Site information** to open it.
- Change the details, then click **Save** in the widget.

![Site information widget](./images/nest-site-information-widget.png)

For the other footer columns, see [Widgets](./usage-widgets.md#footer-widgets).

## Copyright text

Go to Admin -> Appearance -> Theme options -> General and change **Copyright**. Use `%Y` for the current year, for
example `Copyright © %Y Your Company. All rights reserved.`

## Contact page

The offices on the Contact page are in Admin -> Appearance -> Theme options -> Contact info boxes. Each box has a name,
address, phone and email.

![Contact info boxes in theme options](./images/nest-contact-info-boxes.png)

To change the map, go to Admin -> Pages, edit the **Contact** page and replace the address in the Google Maps block.

## The website still shows the old details

Go to Admin -> Platform Administration -> Cache Management and click **Clear all CMS cache**, then reload the page.
