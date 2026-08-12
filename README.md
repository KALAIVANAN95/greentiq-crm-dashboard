# GreenIQ Advanced CRM Dashboard

Frontend task implementation for the GreenIQ Innovations Front-End Developer assessment.

## Required stack

- Next.js App Router
- TypeScript
- Tailwind CSS
- shadcn/ui-compatible local UI components (`components.json` included)
- TanStack Query for all customer data operations
- dnd-kit for drag-and-drop
- React Hook Form + Zod for form validation
- Mock API using Next.js Route Handlers

## Run

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Implemented requirements

### Customer list
- Name, email, phone, company, status, last contact date
- Search by name, email or company
- 300ms debounced search
- Sorting by name, email and last contact date
- Pagination: 10, 25 and 50 per page
- Responsive table with horizontal scrolling on small screens

### Advanced filters
- Active / Inactive status checkboxes
- Company multi-select
- Last-contact date range
- Partial phone matching
- Partial email matching
- Apply and Clear All
- Active filter count
- Pre-built templates: Active Customers, Recent Contacts, Inactive Customers
- User-created saved filters stored in localStorage
- Saved filter delete action
- Filters combine with search

### Customer management
- Add customer
- Edit customer
- View customer details in a modal
- Delete with confirmation dialog
- Update last contact date
- Notes field

### TanStack Query
- `useQuery` for customer reads
- `useMutation` for add/edit/delete
- `useQueryClient` invalidation after mutations
- stale time, loading and error states
- Refetch button

### Form validation and feedback
- shadcn/ui-compatible Form components
- Required field validation
- Email format validation
- Phone format validation
- Inline validation errors
- Disabled submit while saving
- Success/error toast notifications

### Drag & drop
- dnd-kit implementation
- Drag handle for customer rows
- Reorder customers in the visible list

### Bonus features
- Multi-select customers
- Bulk mark Active / Inactive
- Bulk delete with confirmation
- Export currently filtered customers to CSV
- Dark / light theme toggle
- `Ctrl/Cmd + K` shortcut to open filters
- Debounced search
- Loading skeleton and empty state

## Architecture

```text
src/
├── app/
│   ├── api/customers/          # Mock CRUD API
│   ├── globals.css
│   ├── layout.tsx
│   ├── page.tsx
│   └── providers.tsx
├── components/
│   ├── customers/              # Table, filters, form, details
│   ├── dashboard/              # Dashboard + stats
│   ├── layout/                 # Sidebar + header
│   └── ui/                     # Reusable shadcn-style primitives
├── hooks/                      # React Query + debounce hooks
├── lib/                        # API client and utilities
├── mock/                       # Mock customer dataset
└── types/                      # Domain types
```

## Mock API behavior

The task allows mock APIs, so customer CRUD is implemented with Next.js Route Handlers and an in-memory dataset. Data resets when the Next.js development/server process restarts.

## Submission notes

- Focus is on architecture, filter correctness, reusable components and responsive UI.
- Meaningful component separation keeps business logic out of individual UI primitives.
- The advanced filter panel is intentionally treated as the primary feature because the task marks filters as critical.
