# Database Seeding Scripts

This directory contains scripts to populate your Firebase Firestore database with initial data.

## Prerequisites

Before running any seeding scripts, make sure you have:

1. **Firebase project configured** - Your Firebase configuration should be set up in `.env.local`
2. **Dependencies installed** - Run `npm install` in the project root
3. **TypeScript execution runtime** - Install tsx globally: `npm install -g tsx`

## Available Scripts

### 1. Seed Petrol Pumps

Seeds 7 real petrol pump locations near Alandi, Pune into Firestore.

**Run the script:**
```bash
npx tsx scripts/seed-petrol-pumps.ts
```

**What it does:**
- Adds 7 petrol pump locations to the `petrol_pumps` collection
- Includes complete information: name, address, coordinates, ratings, hours, services
- Automatically checks for existing data to prevent duplicates
- All pumps are in the Alandi area (Maharashtra 412105)

**Data included:**
- Tuljabhavani Bharat Petroleum & CNG (24 hours)
- HPCL near Chovisawadi
- HPCL Vishweshwar Nagar
- HPCL Gawde Patil Petroleum (24 hours)
- BPCL Ghundare Patil petroleum MNGL CNG
- Indian Oil Thakur Vasti
- BP RAHEE PETROLEUM (24 hours)

## Manual Firebase Console Method

If you prefer to add data manually or the script doesn't work:

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Select your project: `studio-5634502908-b50a6`
3. Navigate to **Firestore Database**
4. Click **Start collection**
5. Collection ID: `petrol_pumps`
6. Add documents with the following structure:

```json
{
  "name": "Tuljabhavani Bharat Petroleum & CNG",
  "address": "Talekar Park, Vahile Nagar, Dudulgaon, Maharashtra 412105",
  "location": {
    "lat": 18.6747594,
    "lng": 73.8829554
  },
  "rating": 4.0,
  "isOpen": true,
  "hours": "Open 24 hours",
  "type": "petrol_pump",
  "services": ["Petrol", "Diesel", "CNG"],
  "amenities": ["24/7 Service", "Payment Options"],
  "phone": "",
  "createdAt": "2024-01-XX",
  "updatedAt": "2024-01-XX"
}
```

Repeat for all 7 locations (see `seed-petrol-pumps.ts` for complete data).

## Troubleshooting

### Error: "Cannot find module 'firebase/app'"
**Solution:** Make sure Firebase is installed:
```bash
npm install firebase
```

### Error: "process is not defined"
**Solution:** Install Node types:
```bash
npm install --save-dev @types/node
```

### Error: "Permission denied"
**Solution:** Check your Firebase security rules. For development, you can use:
```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /{document=**} {
      allow read, write: if request.auth != null;
    }
  }
}
```

### Script runs but no data appears
**Solution:** 
1. Verify your Firebase config is correct in the script
2. Check Firebase Console for any error logs
3. Ensure you have internet connection
4. Try running with authentication first (sign in to the app)

## Next Steps

After seeding the data:
1. Restart your development server: `npm run dev`
2. Navigate to `/find-fuel` page
3. The map should now display all 7 petrol pump locations
4. You can click on each marker to see details

## Future Seeds

You can create additional seeding scripts for:
- Sample vehicles
- Demo service vendors
- Test user accounts (for development)
- Sample reminders and logbook entries

Follow the same pattern as `seed-petrol-pumps.ts`.
