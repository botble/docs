# Installation via Web Interface

DeskHive includes a web-based installer for easy setup.

## Step 1: Upload Files

1. Download the package and unzip it. It contains `main.zip` (the application), `document.zip` and `readme.txt`.
2. Upload `main.zip` to your domain or subdomain folder and extract it there. Make sure hidden files such as `.env` and `.htaccess` are included.
3. Create an empty MySQL/MariaDB database.
4. Set directory permissions:

```bash
chmod -R 755 storage bootstrap/cache
chown -R www-data:www-data storage bootstrap/cache
```

## Step 2: Run Web Installer

Access the installer at:

```
https://your-domain.com/install/welcome
```

There is no `install` folder or `install.php` file in the package. The installer is part of the application and runs at this URL.

The installer will guide you through:

1. **System Requirements Check** - Verifies PHP version, extensions, and permissions
2. **Database Configuration** - Enter MySQL/MariaDB credentials
3. **Admin Account Setup** - Create your administrator account
4. **Installation Complete** - Database tables created and configured

## Step 3: Initial Configuration

After installation, configure DeskHive at **Admin → Settings → Support Desk Settings**:

### General Settings

| Setting | Default | Description |
|---------|---------|-------------|
| Default department | None | Department automatically assigned to new tickets |
| Default priority | None | Priority automatically assigned to new tickets |
| Auto close days | 0 | Days without a customer reply before an answered ticket is auto-closed (0 = disabled) |
| Enable auto-assign | On | Automatically assign tickets to agents |
| Department-based ticket visibility | Off | Agents only see tickets from their departments |
| Tickets per page | 20 | Number of tickets shown per page |
| Ticket ID prefix | SD | Prefix used in ticket reference IDs |

### Customer Portal Settings

| Setting | Default | Description |
|---------|---------|-------------|
| Customer registration | On | Allow customers to self-register |
| Show Tickets page | On | Display the Tickets page in customer portal |
| Show Knowledge Base page | On | Display the Knowledge Base page in customer portal |
| Max tickets per day | 5 | Maximum tickets a customer can submit per day (0 = unlimited) |

### Notification Settings

| Setting | Default | Description |
|---------|---------|-------------|
| Notify staff on new ticket | On | Email agents when a new ticket is created |
| Notify staff on customer reply | On | Email agents when a customer replies |
| Notify customer on staff reply | On | Email customer when an agent replies |
| Notify customer on status change | On | Email customer when ticket status changes |
| Notification email | Empty | Override email address for outgoing notifications |

## Step 4: Setup Cron Job

Add the following cron entry to configure scheduled tasks for auto-closing inactive tickets:

```bash
* * * * * cd /path-to-your-project && php artisan schedule:run >> /dev/null 2>&1
```

## Permissions

Configure user permissions in **Admin → Settings → Roles**. Edit the desired role and enable Support Desk permissions:

- Tickets (Index, Edit, Delete)
- Categories (Index, Create, Edit, Delete)
- Departments (Index, Create, Edit, Delete)
- Knowledge Articles (Index, Create, Edit, Delete)
- Labels (Index, Create, Edit, Delete)
- Custom Fields (Index, Create, Edit, Delete)
- Products (Index, Create, Edit, Delete)
- Canned Responses (Index, Create, Edit, Delete)
- Agents (Index, Create, Edit, Delete)
- Customers (Index, Edit, Delete)
- Activity Logs (Index)
