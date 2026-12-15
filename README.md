![Time Tracker: The timer, the form for adding time by hand, the recent entries of the signed-in person and the timers the team is running.](.github/time-tracker.png)

# Time Tracker

An open source time tracker for a small agency, with live timers, a week view of hours per project, reports by client and person, and invoices that clients pay by card. Use the time tracker as it is, or ask an AI agent such as Claude Code for each change your agency needs.

**[Run the time tracker on your machine](https://elements.dev/apps/time-tracker)**

The app's code is open source and MIT licensed. You pay for the Elements tooling, and a free trial gets you started. Need help? Write to hello@elements.dev.

## Features

- **Timers.** Pick a project and start the timer. Starting another timer stops the running one, and the team sees who is tracking which project.
- **Manual entries.** Add time by hand with a project, a date, a duration and a note, and mark the time billable or not.
- **Week view.** A chart and a table of hours per project for each day of a week. An admin can open the week of any teammate.
- **Reports.** Hours, billable hours and amounts by client, by person and by project for a date range.
- **Clients and projects.** Add clients and projects, set an hourly rate for each project, and archive a project that is finished.
- **Invoices.** Preview the unbilled time of a client, create a draft invoice, send it by email and see when the client has paid. The client pays by card from a link.

## Elements

You continue building the time tracker with your own AI agent and the Elements tooling.

Elements is a build server, full stack framework, Postgres database and deployment, engineered as one system. This time tracker is built with these parts of Elements:

- **Live tables.** Time entries and invoices change on every open screen when one person changes them, such as the running timers on the Track screen.
- **Sign-in and sessions.** Admin and team accounts, with an email and password sign-in.
- **RPC functions.** The browser calls server functions directly, such as the function that previews the line items of an invoice before the invoice is created.
- **Email.** The invoice email that sends the client a link to view and pay the invoice.
- **Migrations.** SQL files define the tables and the sample data, and the build applies each file.

The build server checks the agent's work as the agent builds: it type checks the server and browser code, applies migrations and reports each error to the agent. A security mistake, such as calling a server-only function from the browser, is a compile error. The agent reads the report and fixes its own mistakes before it tells you a feature is done. The same checks run on every feature you ask for next.
