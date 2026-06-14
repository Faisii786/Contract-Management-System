# Contract Management System

Rent contract portal for uploading, tracking, and downloading signed contracts.

## Tech stack

- Next.js (App Router)
- TypeScript
- Tailwind CSS
- Microsoft Graph API (app-only authentication)

## Prerequisites

1. **Azure App Registration** with client secret
2. **Microsoft Graph application permissions** (admin consent required):
   - `Sites.ReadWrite.All` — upload files, update metadata, list libraries
   - Or narrower permissions if your tenant policy requires it
3. Access to SharePoint site:
   `https://internationalrecruitment.sharepoint.com/sites/RentContractManagement`

## Setup

### 1. Install dependencies

```bash
npm install
```

### 2. Environment variables

Copy `.env.example` to `.env.local` and fill in values:

```bash
cp .env.example .env.local
```

| Variable | Description |
|----------|-------------|
| `MICROSOFT_TENANT_ID` | Azure AD tenant ID |
| `MICROSOFT_CLIENT_ID` | App registration client ID |
| `MICROSOFT_CLIENT_SECRET` | Client secret (server-side only) |
| `SHAREPOINT_HOSTNAME` | e.g. `internationalrecruitment.sharepoint.com` |
| `SHAREPOINT_SITE_PATH` | e.g. `/sites/RentContractManagement` |
| `SHAREPOINT_RENT_CONTRACTS_LIBRARY` | Document library display name |
| `SHAREPOINT_RENT_TRACKING_LIST` | List display name |
| `SHAREPOINT_SIGNED_CONTRACTS_LIBRARY` | Document library display name |

**Never commit `.env.local` or expose the client secret to the browser.**

### 3. SharePoint internal column names (important)

Display names and internal names differ in SharePoint. Update placeholders in:

```
lib/sharepoint-columns.ts
```

Replace each placeholder with the real internal name from your library/list column settings (URL parameter `Field=...`) or via Graph:

```
GET /sites/{site-id}/lists/{list-id}/columns
```

### 4. Run locally

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) — redirects to **Contracts**.

## Pages

| Route | Purpose |
|-------|---------|
| `/upload` | Upload PDF + signer emails + metadata |
| `/contracts` | List files from Rent Contracts library |
| `/tracking` | Read Rent Tracking list |
| `/signed-contracts` | List and download signed PDFs |

## API routes

| Method | Route | Description |
|--------|-------|-------------|
| `POST` | `/api/contracts/upload` | Upload PDF and set metadata |
| `GET` | `/api/contracts` | List rent contracts |
| `GET` | `/api/tracking` | List tracking rows |
| `GET` | `/api/signed-contracts` | List signed contracts |
| `GET` | `/api/signed-contracts?itemId={id}` | Get short-lived download URL |

## Security notes

- Client secret is only read in server-side code (`lib/env.ts`, API routes).
- Microsoft Graph calls run on the server; the frontend never sees credentials.
- Download URLs from Graph are time-limited and fetched server-side per request.

## Project structure

```
app/
  api/contracts/          # Upload + list contracts
  api/tracking/           # Tracking list
  api/signed-contracts/   # Signed files + download
  upload/                 # Upload page
  contracts/              # Contracts list page
  tracking/               # Tracking page
  signed-contracts/       # Signed contracts page
components/               # Layout, sidebar, UI states
lib/
  microsoft-graph.ts      # Graph helper functions
  sharepoint-columns.ts   # Internal column name placeholders
  env.ts                  # Environment config
```

## Production build

```bash
npm run build
npm start
```
