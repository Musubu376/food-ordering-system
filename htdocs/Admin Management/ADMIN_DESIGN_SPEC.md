# Mercato Centrale Admin Panel - Stall Rental Management System
## Design Specification & Requirements

---

## 1. EXECUTIVE SUMMARY

The Admin Panel for Mercato Centrale is a specialized web-based management system for handling food court stall rental operations. The system enables administrators to monitor rental status, manage payments, track dues, and generate comprehensive rental reports.

**Key Focus Areas:**
- Stall rental fee management
- Payment tracking and recording
- Vendor/stall information management
- Due date and overdue account monitoring
- Rental performance reporting

---

## 2. CORE ADMIN FUNCTIONALITIES

### 2.1 Stall Management
- **View All Stalls**: Display list of all food stalls with rental status
- **Add New Stall**: Register new stalls with details (location, size, monthly rent)
- **Edit Stall Details**: Update stall information (name, location, rental rate)
- **Deactivate/Archive Stalls**: Mark stalls as inactive when not in use
- **Stall Categories**: Organize stalls by type (Italian, Coffee, Bakery, etc.)

### 2.2 Vendor Management
- **Vendor Directory**: Complete list of all vendors with contact information
- **Vendor Profile**: View vendor details (name, business type, contact, address)
- **Assign Vendors to Stalls**: Link vendors to specific stalls
- **Vendor Status**: Track if vendor is active, suspended, or inactive
- **Contact Information**: Store phone numbers, emails, business addresses

### 2.3 Rental Payment Management
- **Record Payments**: Log rental payments received from vendors
- **Payment History**: View complete payment transaction history per vendor
- **Payment Methods**: Track payment method used (cash, bank transfer, check)
- **Payment Confirmation**: Generate and store payment receipts/confirmations
- **Bulk Payment Recording**: Record multiple payments in one session

### 2.4 Due Date & Overdue Tracking
- **Rental Due Dates**: Set and manage monthly/annual rental due dates
- **Payment Due Calendar**: Visual calendar showing payment deadlines
- **Overdue Alerts**: Automatic flagging of overdue payments
- **Overdue Dashboard**: Dedicated view for vendors with overdue payments
- **Notification System**: Alert admins about upcoming and overdue payments
- **Collection Status**: Track follow-up actions on overdue accounts

### 2.5 Rental Agreements & Terms
- **Rental Contracts**: Store rental agreement documents and terms
- **Lease Duration**: Track lease start date, end date, and renewal dates
- **Rent Amount**: Record monthly/annual rental amounts
- **Auto-Renewal Terms**: Manage automatic contract renewal settings
- **Special Conditions**: Note any special terms or agreements

### 2.6 Financial Reporting
- **Monthly Rental Report**: Summary of all rental income by month
- **Vendor Payment Status Report**: Current status of all vendor accounts
- **Overdue Accounts Report**: Detailed list of vendors with outstanding payments
- **Payment Collection Report**: Track collection efficiency and outstanding amounts
- **Stall Occupancy Report**: Show which stalls are occupied, vacant, or pending
- **Revenue Trends**: Visualize rental income trends over time
- **Export Reports**: Download reports as PDF or CSV

### 2.7 Analytics & Dashboard
- **Total Revenue**: Display total monthly rental income
- **Collection Rate**: Percentage of on-time payments
- **Outstanding Amount**: Total amount owed by all vendors
- **Active Stalls**: Number of occupied vs. vacant stalls
- **Payment Status Breakdown**: Pie chart of paid/overdue/pending
- **Recent Transactions**: Latest payment records

---

## 3. PROCESS FLOW

### 3.1 Monthly Rental Cycle
```
1. Rental Period Begins (1st of month)
   ├─ Payment Due Date Reminder (5 days before due date)
   └─ Payment Due Date (e.g., 10th of month)

2. Payment Recording
   ├─ Admin receives payment from vendor
   ├─ Records payment in system
   ├─ Associates payment with stall/vendor
   └─ Generates receipt

3. Overdue Tracking
   ├─ If payment not received by due date
   ├─ System marks as "Overdue"
   ├─ Admin notified of overdue status
   └─ Admin initiates collection follow-up

4. Reporting
   ├─ Generate monthly reports
   ├─ Reconcile all payments
   ├─ Archive completed rental period
   └─ Prepare for next cycle
```

### 3.2 New Stall Registration Flow
```
1. Admin initiates stall registration
2. Enters stall details (location, size, category, monthly rent)
3. Selects assigned vendor
4. Sets rental agreement terms
5. Confirms and saves
6. Stall becomes active in system
```

### 3.3 New Vendor Onboarding Flow
```
1. Admin creates vendor profile
2. Enters contact information
3. Assigns to available stall
4. Sets rental agreement
5. Initiates first payment collection
6. Activates vendor account
```

### 3.4 Payment Collection Flow
```
1. Payment received from vendor
2. Admin navigates to "Record Payment"
3. Selects vendor/stall
4. Enters payment details (amount, method, date)
5. Adds notes/references
6. Confirms and saves
7. Receipt generated automatically
8. Payment marked as recorded
```

---

## 4. DATABASE SCHEMA (High-Level Overview)

### Tables Required:
```
stalls
├─ stall_id (PK)
├─ stall_name
├─ location
├─ size_category
├─ monthly_rent
├─ status (active/inactive/maintenance)
└─ created_date

vendors
├─ vendor_id (PK)
├─ vendor_name
├─ business_type
├─ contact_email
├─ contact_phone
├─ address
├─ status (active/suspended/inactive)
└─ registration_date

stall_assignments
├─ assignment_id (PK)
├─ stall_id (FK)
├─ vendor_id (FK)
├─ assignment_start_date
├─ assignment_end_date
└─ status

rental_agreements
├─ agreement_id (PK)
├─ stall_id (FK)
├─ vendor_id (FK)
├─ monthly_rent_amount
├─ lease_start_date
├─ lease_end_date
├─ renewal_status
├─ terms_conditions
└─ created_date

rental_payments
├─ payment_id (PK)
├─ vendor_id (FK)
├─ stall_id (FK)
├─ amount
├─ payment_date
├─ payment_method
├─ due_date
├─ status (paid/overdue/pending)
├─ receipt_number
└─ notes

payment_schedules
├─ schedule_id (PK)
├─ vendor_id (FK)
├─ due_date
├─ amount_due
├─ status (upcoming/due/overdue/paid)
└─ reminder_sent

admin_notifications
├─ notification_id (PK)
├─ admin_id (FK)
├─ notification_type
├─ related_vendor_id
├─ message
├─ created_date
└─ is_read
```

---

## 5. UI STRUCTURE & NAVIGATION

### 5.1 Main Navigation Menu
```
┌─────────────────────────────────────────────┐
│ Mercato Centrale Admin Panel                │
├─────────────────────────────────────────────┤
│ ☰ MENU                                      │
│                                             │
│ 📊 Dashboard                                │
│ 🏢 Stalls                                   │
│ 👥 Vendors                                  │
│ 💰 Payments                                 │
│ 📅 Payment Schedule                         │
│ ⚠️  Overdue Accounts                        │
│ 📋 Reports                                  │
│ ⚙️  Settings                                │
│                                             │
└─────────────────────────────────────────────┘
```

### 5.2 UI Sections Overview

#### **Section 1: Dashboard**
- **Quick Stats Cards**
  - Total Monthly Revenue
  - Collection Rate (%)
  - Outstanding Amount
  - Active Stalls Count
  - Overdue Accounts Count

- **Key Charts**
  - Payment Status Breakdown (Pie Chart)
  - Monthly Revenue Trend (Line Chart)
  - Collection Rate Trend (Line Chart)

- **Quick Actions**
  - Record New Payment
  - View Overdue Accounts
  - Generate Monthly Report

- **Recent Activity Feed**
  - Latest payments recorded
  - New vendor registrations
  - Overdue alerts

---

#### **Section 2: Stalls Management**
- **Stall List View**
  - Stall Name
  - Location
  - Size/Category
  - Monthly Rent Amount
  - Assigned Vendor
  - Status (Active/Inactive/Maintenance)
  - Last Payment Date
  - Payment Status Indicator
  - Action Buttons (Edit, View Details, Deactivate)

- **Search & Filters**
  - Search by stall name or location
  - Filter by status
  - Filter by category
  - Filter by payment status

- **Stall Detail View**
  - Stall information
  - Assigned vendor details
  - Payment history (last 12 months)
  - Rental agreement details
  - Current payment status
  - Edit and deactivate options

- **Add New Stall Form**
  - Stall name
  - Location/Address
  - Size category (Small/Medium/Large)
  - Monthly rent amount
  - Category (Italian, Coffee, Bakery, etc.)
  - Assigned vendor (dropdown)
  - Status
  - Submit button

---

#### **Section 3: Vendors Management**
- **Vendor List View**
  - Vendor Name
  - Business Type
  - Contact Email
  - Phone Number
  - Assigned Stalls
  - Account Status
  - Account Balance (owed/paid status)
  - Last Payment Date
  - Action Buttons (View, Edit, Suspend, Contact)

- **Search & Filters**
  - Search by vendor name or email
  - Filter by business type
  - Filter by status
  - Filter by account balance status

- **Vendor Profile View**
  - Vendor information (Name, Email, Phone, Address)
  - Business details
  - Assigned stalls
  - Payment history (table format)
  - Current account status
  - Rental agreements
  - Contact history
  - Edit and manage options

- **Add New Vendor Form**
  - Vendor name
  - Business type
  - Email address
  - Phone number
  - Business address
  - Contact person
  - Status
  - Submit button

---

#### **Section 4: Payment Recording**
- **Record Payment Form**
  - Vendor selector (searchable dropdown)
  - Stall selector (auto-populated from vendor)
  - Payment date (date picker)
  - Payment method (dropdown: Cash, Bank Transfer, Check)
  - Amount paid
  - Receipt/Reference number
  - Payment notes
  - Submit button

- **Payment History Table**
  - Date
  - Vendor Name
  - Stall Name
  - Amount
  - Payment Method
  - Receipt Number
  - Status
  - Action buttons (View, Edit, Print Receipt)

- **Quick Payment Entry**
  - Rapid entry mode for bulk payments
  - List of vendors with amounts due
  - Quick checkboxes and amount fields
  - Batch submit option

---

#### **Section 5: Payment Schedule**
- **Calendar View**
  - Monthly calendar
  - Color-coded payment statuses
  - Upcoming due dates highlighted
  - Click date to see details

- **Schedule List View**
  - Vendor Name
  - Due Date
  - Amount Due
  - Status (Upcoming/Due/Overdue/Paid)
  - Days Until Due (or Days Overdue)
  - Payment Received Date
  - Action buttons

- **Filters**
  - Filter by month/year
  - Filter by status
  - Filter by vendor

---

#### **Section 6: Overdue Accounts**
- **Priority Alert Panel**
  - Top overdue accounts by amount
  - Most overdue by days
  - Collection priority list

- **Overdue Details Table**
  - Vendor Name
  - Stall Name
  - Amount Owed
  - Days Overdue
  - Last Payment Date
  - Contact Information
  - Follow-up Status
  - Action buttons (Mark Paid, Send Reminder, Contact Vendor)

- **Collection Status Tracking**
  - Reminder sent status
  - Last follow-up date
  - Follow-up notes
  - Collection action history

---

#### **Section 7: Reports**
- **Report Dashboard**
  - Monthly Rental Report
  - Vendor Payment Status Report
  - Overdue Accounts Report
  - Payment Collection Report
  - Stall Occupancy Report
  - Revenue Trends Report

- **Monthly Rental Report**
  - Summary statistics
  - Vendor-wise breakdown
  - Payment status summary
  - Total revenue
  - Outstanding amount
  - Export buttons (PDF, CSV)

- **Vendor Payment Status Report**
  - All vendors listed
  - Current balance status
  - Last payment date
  - Payment frequency
  - Account health indicator
  - Export options

- **Overdue Accounts Report**
  - All overdue vendors
  - Amount owed per vendor
  - Days overdue
  - Priority indicator
  - Collection history
  - Export options

- **Payment Collection Report**
  - Collection efficiency metrics
  - On-time payment rate
  - Average days to collect
  - Collection timeline chart
  - Vendor performance ranking
  - Export options

- **Stall Occupancy Report**
  - Total stalls
  - Occupied stalls
  - Vacant stalls
  - Stalls in maintenance
  - Occupancy rate (%)
  - List of vacant stalls
  - Export options

---

#### **Section 8: Settings**
- **System Settings**
  - Default rental payment due date
  - Payment reminder days (before due)
  - Overdue definition (days)
  - Report generation frequency
  - Email notification settings

- **Admin Account**
  - Profile information
  - Password management
  - Login history

---

## 6. KEY FEATURES & FUNCTIONALITY SUMMARY

| Feature | Priority | Description |
|---------|----------|-------------|
| Stall Management | HIGH | Create, edit, view stalls with rental details |
| Vendor Management | HIGH | Manage vendor profiles and assignments |
| Payment Recording | HIGH | Log rental payments with details |
| Due Date Tracking | HIGH | Monitor and alert on payment due dates |
| Overdue Monitoring | HIGH | Flag and track overdue accounts |
| Payment History | HIGH | Complete audit trail of all payments |
| Dashboard Analytics | MEDIUM | KPI cards and trend visualization |
| Monthly Reports | MEDIUM | Generate comprehensive rental reports |
| Payment Schedule Calendar | MEDIUM | Visual payment due date management |
| Overdue Alerts | MEDIUM | Automated alerts for overdue payments |
| Bulk Payment Entry | MEDIUM | Quick entry for multiple payments |
| Receipt Generation | MEDIUM | Automated receipt creation |
| Report Export | LOW | Download reports as PDF/CSV |
| Email Notifications | LOW | Notify admins of key events |

---

## 7. PROPOSED UI LAYOUT

```
┌─────────────────────────────────────────────────────────┐
│ Header: Mercato Centrale Admin | User: Admin | Logout   │
├──────────┬──────────────────────────────────────────────┤
│          │                                              │
│  SIDEBAR │         MAIN CONTENT AREA                    │
│          │                                              │
│ Dashboard├  ┌──────────────────────────────────────┐   │
│ Stalls   │  │ Dashboard / Active Section           │   │
│ Vendors  │  │                                      │   │
│ Payments │  │ Quick Stats (Cards)                  │   │
│ Schedule │  │ ┌────┬────┬────┬────┬────┐          │   │
│ Overdue  │  │ │Rev │Rate│Owed│Stls│Over│          │   │
│ Reports  │  │ └────┴────┴────┴────┴────┘          │   │
│ Settings │  │                                      │   │
│          │  │ Charts & Visualizations              │   │
│          │  │ ┌──────────────────────────────┐    │   │
│          │  │ │ Payment Status Pie Chart     │    │   │
│          │  │ └──────────────────────────────┘    │   │
│          │  │                                      │   │
│          │  │ Quick Actions Buttons                │   │
│          │  │ [Record Payment] [View Overdue]     │   │
│          │  │                                      │   │
│          │  │ Recent Activity                      │   │
│          │  │ • Payment recorded - Vendor X       │   │
│          │  │ • Payment overdue - Vendor Y        │   │
│          │  └──────────────────────────────────┘   │   │
│          │                                              │
└──────────┴──────────────────────────────────────────────┘
```

---

## 8. IMPLEMENTATION ROADMAP

### Phase 1: Core Infrastructure
- [ ] Set up database schema
- [ ] Create API endpoints for stall management
- [ ] Create API endpoints for vendor management
- [ ] Create API endpoints for payment recording

### Phase 2: Dashboard & Core Screens
- [ ] Build Dashboard with KPI cards
- [ ] Build Stalls Management screen
- [ ] Build Vendors Management screen
- [ ] Build Payment Recording screen

### Phase 3: Tracking & Monitoring
- [ ] Build Payment Schedule view
- [ ] Build Overdue Accounts screen
- [ ] Implement status indicators and alerts
- [ ] Add payment history views

### Phase 4: Reporting
- [ ] Build Reports dashboard
- [ ] Create Monthly Rental Report
- [ ] Create Vendor Payment Status Report
- [ ] Create Overdue Accounts Report
- [ ] Add export functionality (PDF/CSV)

### Phase 5: Advanced Features
- [ ] Add email notifications
- [ ] Implement bulk payment entry
- [ ] Add receipt generation/printing
- [ ] Add settings management
- [ ] Performance optimization

---

## 9. TECHNICAL CONSIDERATIONS

### Frontend Stack (Current Setup):
- **Framework**: React with TypeScript
- **Build Tool**: Vite
- **UI Library**: Radix UI Components
- **Styling**: Tailwind CSS + Emotion
- **State Management**: (To be determined)
- **Charts**: (Recommended: Recharts or Chart.js)
- **Date Handling**: date-fns
- **Icons**: Lucide React or Material UI Icons

### Backend Requirements:
- RESTful API endpoints for CRUD operations
- Database: MySQL (based on existing setup)
- Authentication & Authorization
- Payment processing integration (if needed)
- Report generation service

### Key API Endpoints Needed:
```
Stalls:
  GET    /api/stalls
  POST   /api/stalls
  GET    /api/stalls/:id
  PUT    /api/stalls/:id
  DELETE /api/stalls/:id

Vendors:
  GET    /api/vendors
  POST   /api/vendors
  GET    /api/vendors/:id
  PUT    /api/vendors/:id
  DELETE /api/vendors/:id

Payments:
  GET    /api/payments
  POST   /api/payments
  GET    /api/payments/:id
  PUT    /api/payments/:id
  GET    /api/vendors/:id/payment-history

Reports:
  GET    /api/reports/monthly-rental
  GET    /api/reports/payment-status
  GET    /api/reports/overdue
  GET    /api/reports/occupancy
  GET    /api/reports/export?format=pdf|csv
```

---

## 10. SUCCESS METRICS

- ✅ All admin functionalities implemented
- ✅ Intuitive and responsive UI
- ✅ Fast report generation (< 2 seconds)
- ✅ Accurate payment tracking
- ✅ Clear visual indicators for payment status
- ✅ Easy overdue account identification
- ✅ Complete audit trail of all transactions
- ✅ User can complete common tasks in < 3 clicks

---

## 11. EXCLUDED FEATURES

As per requirements, the following are NOT included:
- ❌ Customer ordering system
- ❌ Customer-facing payment processing
- ❌ Login/Authentication flows (assumes admin is already logged in)
- ❌ Database setup scripts
- ❌ Dashboards for customer orders or food court operations
- ❌ POS system integration
- ❌ Kitchen/Preparation tracking
- ❌ Menu management
- ❌ Customer feedback/reviews

---

End of Design Specification
