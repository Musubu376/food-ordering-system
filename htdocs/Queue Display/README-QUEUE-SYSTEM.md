# Mercato Centrale Bridgetowne Queue Display System

## Overview
A real-time queue display monitor interface for food hall vendors, designed for large TV/digital signage displays.

## Features

### Display Specifications
- **Color Scheme**: Green (#22c55e) and white theme
- **Orientation**: Landscape (16:9 aspect ratio)
- **Resolution**: Optimized for 1920×1080 (Full HD)
- **Auto-Refresh**: Updates every 5 seconds
- **Live Time**: Updates every second

### Layout Components

1. **Header Section**
   - Large branding title
   - Current date and time
   - Operating hours (3:00 PM - 12:00 AM)
   - System status indicator
   - Live update indicator

2. **Ready Orders Banner**
   - Displays all ready orders across vendors
   - Green background with pulsing animation
   - Shows queue number and vendor name
   - Only appears when orders are ready

3. **6-Column Vendor Grid**
   - Pares Retiro (Stall A-12)
   - TBH (Stall B-05)
   - Turks (Stall C-08)
   - Macao Imperial (Stall D-03)
   - Potato Corner (Stall E-11)
   - Army Navy (Stall F-07)

4. **Queue Cards**
   - **Preparing**: Yellow border, white background, estimated time
   - **Ready**: Green background, white text, pulsing animation, larger size

5. **Footer Section**
   - Customer instructions
   - Payment information
   - WiFi details
   - Help desk information

## Queue Number Format
- Format: Q-### (e.g., Q-001, Q-023)
- Range: Q-019 to Q-036
- Automatically sorted by number

## Status Indicators
- 🟡 **Yellow (Preparing)**: Order in progress with estimated time
- 🟢 **Green (Ready)**: Order ready for pickup with pulsing animation

## Animations
- Ready orders pulse and scale
- Banner pulses continuously
- Live indicator flashes during updates
- Smooth transitions between states

## Technical Stack
- React with TypeScript
- Tailwind CSS for styling
- Auto-refresh simulation with mock data
- Responsive grid layout

## File Structure
```
/src/app/
├── App.tsx                          # Main application
├── components/
│   ├── QueueHeader.tsx             # Header with title and status
│   ├── ReadyOrdersBanner.tsx       # Banner for ready orders
│   ├── VendorColumn.tsx            # Individual vendor display
│   ├── QueueCard.tsx               # Queue number card
│   ├── QueueFooter.tsx             # Footer information
│   └── LiveIndicator.tsx           # Live update indicator
├── types/
│   └── queue.ts                    # TypeScript interfaces
└── utils/
    └── mockData.ts                 # Mock queue data generator
```

## Customization
To modify vendors, edit `/src/app/utils/mockData.ts`:
- Update vendor names, IDs, and stall numbers
- Adjust queue number range
- Change probability of ready orders (currently 40%)
- Modify estimated time ranges

## Display Settings
Recommended settings for TV/digital signage:
- Display mode: Full screen
- Auto-start on boot
- Disable screen timeout
- High brightness for visibility
- Landscape orientation locked
