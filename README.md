# Manpower Management System

A full-stack workforce operations platform for manpower organizations, employee records, attendance, payroll, compliance documents, and administration. The application has separate Admin and Organization workspaces backed by a React frontend and an Express/MongoDB API.

## Features

### Admin workspace

- Organization accounts and work locations: create and maintain organizations, sites, designations, and operational details.
- Employee administration: create and update employee profiles, assign or transfer employees between locations, and maintain employment, salary, bank, and statutory information.
- Attendance oversight: view organization attendance, correct records, import attendance sheets, and review attendance history and registers.
- Payroll: calculate wages over a selected period, review payroll totals, configure overtime, and produce wage registers and salary slips.
- Bank invoices: prepare payment batches and bank letters, review print history, and track monthly payment documents.
- Statutory documents: manage statutory source files and generate compliance PDFs for organizations and locations.
- Settings: maintain master data, attendance symbols, wage and invoice settings, and organization document templates.
- Dashboard and support: review workforce and attendance summaries, manage issue reports, and use the built-in assistant for supported workforce workflows.

### Organization workspace

- Manage organization employees and their employment details.
- Record daily attendance, review history, and work with monthly attendance registers.
- Upload attendance sheets for assisted parsing and review before saving.
- View organization locations, employee documents, and appointment letters.
- Submit and track issue reports.

## Roles and access

- **Admin** accounts have cross-organization administration access, including organizations, payroll, bank invoices, statutory documents, and settings.
- **Organization** accounts are scoped to their own organization and its employees, locations, and attendance.
- The Admin Signup page is available at `/signup`. The server assigns the `admin` role; the client cannot choose a role. Signup does not create an organization. Admins create and configure organizations separately.
- Admin signup is public and creates a privileged account. Restrict or disable public signup before production if only invited administrators should have access. There is no separate Super Admin role.

Authentication uses HTTP-only cookies and signed JWTs. Passwords are hashed by the backend. Admin-only API operations enforce role checks on the server.

## How the application works

### Sign-in and workspace flow

1. An administrator creates an account at `/signup`, or an operator provisions one with `npm run seed:admin`.
2. The user signs in. The API validates the credentials, sets an HTTP-only session cookie, and returns the account profile.
3. The dashboard loads the current user from the API. The server-verified role determines which workspace and permissions are available.
4. Admins create organizations and locations, configure shared settings, and create organization accounts. Organization accounts are not created as part of Admin Signup.

```mermaid
flowchart TD
	A[Admin signup or seed] --> B[Admin account saved]
	B --> C[Sign in]
	C --> D[API validates credentials and sets session cookie]
	D --> E{Server-verified role}
	E -->|Admin| F[Admin dashboard]
	E -->|Organization| G[Organization dashboard]
	F --> H[Create organizations and locations]
	F --> I[Configure master data and document settings]
	H --> J[Create organization account]
	J --> G
	G --> K[Access own employees and attendance]
```

### Workforce operations flow

1. Set up master data such as work names, designations, employment details, and wage settings.
2. Create an organization and its locations, then create or import employee records and assign employees to locations.
3. Record attendance manually or upload a monthly attendance sheet. Review parsed marks before saving them.
4. Use attendance history and registers to review results. Admins can calculate payroll for a selected period and prepare wage registers and salary slips.
5. Generate or export related bank letters, invoices, appointment letters, and statutory documents. Issue reports and notifications support follow-up work.

```mermaid
flowchart LR
	A[Configure settings] --> B[Create organization and locations]
	B --> C[Add employees and assign locations]
	C --> D[Record or import attendance]
	D --> E[Review attendance history and registers]
	E --> F[Calculate payroll]
	F --> G[Wage registers and salary slips]
	F --> H[Bank payment documents]
	B --> I[Appointment and statutory documents]
```

## Screenshots

The screenshots below show the main administration and workforce workflows.

<details open>
<summary>Organization directory</summary>
<br>
<img src="docs/screenshots/01-organizations.png" alt="Admin organization directory with account status and organization list" width="100%">
</details>

<details>
<summary>Organization locations</summary>
<br>
<img src="docs/screenshots/02-organization-locations.png" alt="Organization details and its locations" width="100%">
</details>

<details>
<summary>Attendance register</summary>
<br>
<img src="docs/screenshots/03-attendance-register.png" alt="Monthly employee attendance register with editable day marks" width="100%">
</details>

<details>
<summary>Payroll and wage register</summary>
<br>
<img src="docs/screenshots/04-payroll.png" alt="Payroll wage register with employee wages, overtime, bonus, and totals" width="100%">
</details>

<details>
<summary>Invoice</summary>
<br>
<img src="docs/screenshots/05-invoice.png" alt="Invoice breakdown calculated from attendance and configured rates" width="100%">
</details>

<details>
<summary>Location document pack</summary>
<br>
<img src="docs/screenshots/06-document-pack.png" alt="Selectable PDF document pack for a location and payroll month" width="100%">
</details>

<details>
<summary>Statutory PDFs</summary>
<br>
<img src="docs/screenshots/07-statutory-documents.png" alt="Statutory PDF uploads organized by document type and month" width="100%">
</details>

<details>
<summary>Settings</summary>
<br>
<img src="docs/screenshots/08-settings.png" alt="Admin settings for salary slips, templates, and attendance symbols" width="100%">
</details>

## Technology

- Frontend: React 19, TypeScript, Vite, Chakra UI, and React Router.
- Backend: Node.js, Express 5, and Mongoose.
- Database: MongoDB.

## Requirements

- Node.js 20.19+ or 22.12+.
- npm.
- A MongoDB database for database-backed features.

## Local development

### 1. Configure the backend

From the repository root:

```powershell
cd backend
npm install
```

Create `backend/.env` with values for the settings below. You may use `backend/.env.example` as a variable-name reference, but replace every credential with values you control. Keep `.env` private and never commit it.

| Variable | Purpose |
| --- | --- |
| `PORT` | API port; defaults to `5000`. |
| `MONGODB_URI` | MongoDB connection string. |
| `JWT_SECRET` | Private signing secret of at least 32 characters. |
| `JWT_EXPIRES_IN` | Optional login-token lifetime; defaults to `7d`. |
| `CLIENT_URL` | Frontend origin used when generating password-reset links. |
| `ADMIN_NAME`, `ADMIN_EMAIL`, `ADMIN_PASSWORD` | Credentials used by the admin seed script. Production passwords must be at least 12 characters. |
| `SMTP_HOST`, `SMTP_PORT`, `SMTP_SECURE`, `SMTP_USER`, `SMTP_PASS`, `MAIL_FROM` | Optional email delivery for appointment letters and password resets. |
| `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, `CLOUDINARY_API_SECRET` | Optional Cloudinary integration settings. |

Start the API in this terminal:

```powershell
npm run dev
```

For a database-backed local app, create an Admin account at `http://localhost:5173/signup`. Alternatively, provision one with `npm run seed:admin`; the seed script has demo defaults for non-production use. Replace those credentials before using any shared or production environment.

### 2. Start the frontend

In a second terminal from the repository root:

```powershell
cd frontend
npm install
npm run dev
```

Open the URL printed by Vite, normally `http://localhost:5173`. By default, the frontend sends API requests to `https://manpower-management-10a5.onrender.com/api`. To use the local backend instead, set `VITE_API_URL=/api`; Vite then proxies those requests to `http://localhost:5000`. Set `VITE_API_URL` to another API base URL when needed.

The health endpoint is available at `http://localhost:5000/api/health`. It works without MongoDB; database-backed requests return `503` until the database is connected.

## Production build

Build the frontend from the backend directory:

```powershell
npm run build:frontend
npm start
```

The API serves the built frontend when `frontend/dist` is present. Configure production MongoDB, a private JWT secret, administrator credentials, allowed client origin, and any required SMTP or Cloudinary settings before starting the service.

## API areas

The API is mounted under `/api` and includes:

- `/auth`: signup, login, logout, current session, and password reset.
- `/dashboard`: role-specific dashboard summaries.
- `/organizations`: organization and location management.
- `/employees`: employee records, assignments, imports, and documents.
- `/attendance`: daily attendance, registers, history, uploads, and payroll calculations.
- `/settings` and `/master-data`: configuration and reference data.
- `/tickets` and `/notifications`: issue reporting and notifications.
- `/statutory-documents`: compliance document workflows.
- `/assistant`: supported assistant conversations and actions.

The frontend also generates downloadable documents and exports, including attendance and wage registers, payroll reports, invoices, bank letters, salary slips, and statutory PDFs.

## Verification

Run backend tests:

```powershell
cd backend
npm test
```

Type-check and build the frontend:

```powershell
cd frontend
npm run build
```

## Repository layout

```text
backend/   Express API, Mongoose models, services, scripts, and tests
frontend/  React application, pages, components, and API clients
```

Before sharing or deploying, rotate any credentials that have ever been committed or exposed, use private environment variables, and confirm whether public Admin Signup is appropriate for the deployment.