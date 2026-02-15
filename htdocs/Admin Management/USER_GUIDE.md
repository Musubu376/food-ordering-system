# Mercato Centrale Admin Panel - User Guide

## 🚀 Getting Started

### **Access the Application**
- **URL**: `http://localhost:5177/`
- **Status**: ✅ Live and Running
- **Browser**: Any modern browser (Chrome, Firefox, Edge, Safari)

---

## 📊 Dashboard (Home)

**What it shows:**
- Quick overview of key metrics
- Real-time revenue and collection data
- Visual charts and trends
- Recent activities

**Actions available:**
- Record New Payment (quick button)
- View Overdue Accounts
- Generate Reports
- Add New Stall

**Pro Tip:** Start here to see the overall health of your rental operations.

---

## 🏢 Stalls Management

### **View All Stalls**
1. Click **"Stalls"** in the sidebar
2. See complete list of all food stalls with:
   - Stall name and location
   - Rental amount
   - Assigned vendor
   - Payment status

### **Search & Filter**
- **Search box**: Type stall name or location
- **Category filter**: Select stall type (Italian, Coffee, Desserts, etc.)
- **Status filter**: Active, Inactive, or Maintenance
- **Results update**: Automatically as you type/select

### **Add New Stall**
1. Click **"Add New Stall"** button (green, top right)
2. Fill in the form:
   - Stall name (e.g., "Pizza Roma")
   - Location code (e.g., "A1")
   - Category (dropdown)
   - Monthly rent amount ($)
   - Vendor assignment
   - Status
3. Click **"Save Stall"**

### **View Stall Details**
1. Click the **eye icon** in the Actions column
2. See:
   - Full stall information
   - Payment history
   - Assigned vendor details
   - Current payment status

### **Edit Stall**
1. Click the **pencil icon** (Edit) in the Actions column
2. Update information
3. Save changes

### **Status Indicators**
- 🟢 **Paid**: Payment received on time
- 🔴 **Overdue**: Payment not received after due date
- 🟡 **Pending**: Payment not yet received but still within due period
- ⚫ **Active/Inactive/Maintenance**: Stall operational status

---

## 👥 Vendors Management

### **View Vendor Directory**
1. Click **"Vendors"** in the sidebar
2. See all vendors with:
   - Business name
   - Contact email
   - Assigned stall
   - Account balance status
   - Last payment date

### **Search & Filter Vendors**
- **Search**: By vendor name or email
- **Business Type**: Filter by business category
- **Status**: Active, Suspended, or Inactive
- **Account Balance**: Owed/Paid status

### **View Vendor Profile**
1. Click **eye icon** next to vendor name
2. See detailed profile:
   - Contact information (phone, email, address)
   - Business details
   - Account status
   - Account balance
   - Last payment date
3. Click **"Edit Vendor"** button if needed

### **Add New Vendor**
1. Click **"Add New Vendor"** (top right)
2. Fill vendor details:
   - Vendor name
   - Business type
   - Email address
   - Phone number
   - Business address
3. Click **"Save Vendor"**

### **Account Balance Indicator**
- 🟢 **Paid**: No amount owed
- 🔴 **Owed**: Shows amount due (e.g., "$950 Owed")

---

## 💰 Payment Recording

### **Record a Payment**
1. Click **"Payments"** in the sidebar
2. Click **"Record Payment"** button
3. Fill the form:
   - Select Vendor (vendor and stall auto-populate)
   - Enter Payment Date
   - Choose Payment Method:
     - Bank Transfer
     - Cash
     - Check
   - Enter Amount Paid
   - Enter Receipt Number (for reference)
   - Add any notes
4. Click **"Record Payment"**

### **View Payment History**
1. Scroll down on Payments page to see table
2. Shows all recorded payments with:
   - Date
   - Vendor name
   - Stall name
   - Amount
   - Payment method
   - Receipt number
   - Status

### **Search & Filter Payments**
- **Search**: By vendor or receipt number
- **Method**: Cash, Bank Transfer, or Check
- **Status**: Completed, Pending, or Failed

### **View Receipt**
- Click **download icon** to get payment receipt
- Click **eye icon** to view payment details

### **Summary Statistics**
- Total payments this month
- Bank transfer total
- Cash payments total

---

## 📅 Payment Schedule

### **Calendar View**
1. Click **"Payment Schedule"** → **"Calendar"** button
2. See current month with:
   - Color-coded payment statuses
   - Navigate months with arrows
   - Vendors listed on their due dates

**Color Legend:**
- 🟢 **Green**: Paid
- 🔴 **Red**: Overdue
- 🟠 **Orange**: Due today
- 🔵 **Blue**: Upcoming

### **List View**
1. Click **"Payment Schedule"** → **"List"** button
2. See detailed payment schedule with:
   - Vendor name
   - Due date
   - Amount due
   - Status
   - Days until due / Days overdue
   - Payment received date (if paid)
3. Use status filter to view specific categories

### **View Full Details**
- Click **"Details"** button on any payment
- See vendor contact info and payment history

---

## ⚠️ Overdue Accounts

### **Priority Collections**
1. Click **"Overdue Accounts"** in sidebar
2. See:
   - Total overdue amount
   - Number of overdue accounts
   - Average days overdue

### **View Overdue Accounts List**
- Sorted by days overdue (most overdue first)
- Shows:
  - Vendor name and stall
  - Amount owed
  - Days overdue
  - Last payment date
  - Follow-up status
  - Contact information

### **Update Follow-up Status**
1. Click **"Update Follow-up"** button on any account
2. Select follow-up status:
   - Pending Follow-up
   - Contacted
   - Payment Promised
   - Payment Arranged
3. Add detailed notes (what was discussed, promised date, etc.)
4. Click **"Save Follow-up"**

### **Contact Vendor**
- Click **phone icon** to call vendor
- Click **email icon** to send email
- Both open your default apps

### **Mark as Paid**
- Click **"Mark as Paid"** button when payment received
- Payment will move out of overdue list

### **Follow-up Status Tracking**
- View 4 summary boxes showing:
  - Pending Follow-up (count)
  - Contacted (count)
  - Payment Promised (count)
  - Payment Arranged (count)

---

## 📋 Reports

### **Available Reports**
Click any report icon to generate:

1. **Monthly Rental Report**
   - Revenue vs. collections
   - Outstanding amounts
   - Trends over 6 months
   - Year-to-date totals

2. **Payment Status Report**
   - Payment distribution (pie chart)
   - On-time vs. overdue percentages
   - Current account breakdown

3. **Overdue Accounts Report**
   - All overdue vendors
   - Amount owed each
   - Days overdue
   - Last payment dates

4. **Stall Occupancy Report**
   - Total stalls
   - Occupied stalls
   - Vacant stalls
   - Occupancy rate %

5. **Vendor Performance Report**
   - Vendor payment rates (%)
   - Performance ratings (Excellent/Good/Needs Attention)
   - 6-month history

### **Export Reports**
1. Select export format:
   - PDF (formatted document)
   - CSV (spreadsheet data)
2. Click **"Export Report"** button
3. File downloads to your computer

### **Interactive Charts**
- Hover over charts for details
- Charts update based on data
- Zoom in/out on some charts

---

## ⚙️ Settings

### **Configure Payment Due Dates**
1. Click **"Settings"** in sidebar
2. Under "Rental Payment Settings":
   - **Payment Due Day**: Select day of month (e.g., 10th)
   - **Reminder Days Before**: Days before due to remind (e.g., 5)
   - **Overdue Definition**: Days until marked overdue (e.g., 5)
   - **Report Generation Day**: When to auto-generate reports

### **Email & Notifications**
1. Enter your **Admin Email Address**
2. Enable/disable:
   - Email notifications
   - Automatic payment reminders
   - Overdue payment alerts

### **System Information**
- View system version
- Check database status
- See total records count

### **Save Settings**
1. Make your changes
2. Click **"Save Settings"** (green button, bottom right)
3. See confirmation message: "✓ Settings saved successfully"

### **Reset Changes**
- Click **"Reset Changes"** to undo unsaved changes

---

## 🎨 User Interface Tips

### **Color Coding**
- 🟢 **Green**: Positive status (paid, active)
- 🔴 **Red**: Negative status (overdue, overdue)
- 🟡 **Yellow**: Warning/Attention needed
- 🔵 **Blue**: Neutral/Info
- ⚫ **Gray**: Inactive/Secondary

### **Navigation**
- **Sidebar**: Main menu on left (green background)
- **Search boxes**: Find data quickly
- **Filter dropdowns**: Narrow results
- **Action buttons**: Perform tasks (top right usually)

### **Forms**
- **Required fields**: Marked with labels
- **Dropdown menus**: Click to see options
- **Date pickers**: Click field to select date
- **Text areas**: For longer notes

### **Modals (Pop-up Windows)**
- Click outside to close or click Cancel
- All changes lost if not saved
- Click Save/Submit to apply changes

---

## 📱 Common Tasks

### **Record a Monthly Payment**
1. Go to Payments
2. Click "Record Payment"
3. Select vendor
4. Enter date and method
5. Enter amount
6. Enter receipt number
7. Click Save

### **Check What's Due This Month**
1. Go to Payment Schedule
2. Click Calendar view
3. See all dates with vendors
4. Switch to List view for more details

### **Find Overdue Accounts**
1. Go to Overdue Accounts
2. See sorted list of overdue vendors
3. Click Update Follow-up to track collection
4. Get contact info to reach out

### **Generate Monthly Report**
1. Go to Reports
2. Click Monthly Rental Report
3. Review the data
4. Click Export Report (select PDF or CSV)
5. File downloads automatically

### **Add New Stall & Vendor**
1. Go to Stalls → Add New Stall
2. Fill stall form → Save
3. Go to Vendors → Add New Vendor
4. Fill vendor form → Save
5. Go to Payment Schedule to set up payments

---

## ❓ FAQ

**Q: Where do I record a payment?**
A: Go to Payments → Click "Record Payment" button

**Q: How do I see which vendors owe money?**
A: Go to Overdue Accounts - all overdue vendors listed there

**Q: Can I export data?**
A: Yes! Go to Reports → Select report → Click "Export Report" (PDF or CSV)

**Q: How do I track collection follow-ups?**
A: Go to Overdue Accounts → Click "Update Follow-up" on each vendor

**Q: What do the payment statuses mean?**
A: 
- Paid = Payment received on time
- Pending = Not due yet or just received
- Overdue = Past due date, not paid

**Q: Can I edit a payment after recording it?**
A: Yes, click the pencil icon next to payment in the table

**Q: Where is the dashboard?**
A: Click "Dashboard" in the sidebar to return to home

**Q: How do I change settings?**
A: Go to Settings (bottom of sidebar) to configure system

---

## 🆘 Need Help?

All sections are self-explanatory with:
- ✅ Clear labels and headings
- ✅ Intuitive buttons and actions
- ✅ Helpful form placeholders
- ✅ Color-coded status indicators
- ✅ Search and filter capabilities
- ✅ Pop-up modals for complex tasks

**For issues or questions**, refer to the comprehensive design specification document: `ADMIN_DESIGN_SPEC.md`

---

**Happy Admin Managing! 🎉**
