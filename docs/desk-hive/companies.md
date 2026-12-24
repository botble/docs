# Companies

Companies group customers who work for the same organisation. A customer you choose can then see and answer every ticket opened by their colleagues.

Navigate to **Admin → Support Desk → Companies**.

## Creating a Company

1. Click **Create**
2. Enter the name. Email, phone, address and notes are optional
3. Add the company's **Email domains**, one per line, for example `acme.com`
4. Click **Save**

## Email Domains

Email domains link customers to the company automatically:

- A new customer whose email ends with one of the domains is linked when the account is created
- When you save the company, existing customers with a matching email and no company are linked too

Some rules apply:

- Public providers such as `gmail.com` are not allowed
- A domain can belong to only one company
- Removing a domain does not unlink customers who are already in the company

You can also set the company by hand in the customer form.

## Access to Company Tickets

Being linked to a company does not give access to anyone else's tickets. Turn it on per customer:

1. Go to **Admin → Support Desk → Customers** and edit the customer
2. Set **Company**
3. Turn on **Can view all company tickets**
4. Click **Save**

The customer can now see and reply to every ticket opened by members of the company. In the portal, the ticket list gets a **My tickets** / **All company tickets** filter and shows who opened each ticket.

Access is turned off automatically when the customer moves to another company. The company's edit page lists its members and shows who sees all company tickets.

## Deleting a Company

Deleting a company unlinks its customers and removes their access to company tickets. The customers and their tickets are kept.

## Permissions

Agents and admins need the **Companies** permissions in their role to view, create, edit or delete companies.
