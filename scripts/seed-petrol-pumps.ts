/**
 * Script to seed petrol pump data to Firebase Firestore
 * Run with: npx tsx scripts/seed-petrol-pumps.ts
 */

import { initializeApp } from 'firebase/app';
import { getFirestore, collection, addDoc, getDocs } from 'firebase/firestore';

// Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyD7XkKqyaLJ25tp1ekpTnQq7VdSTsM4JmA",
  authDomain: "studio-5634502908-b50a6.firebaseapp.com",
  projectId: "studio-5634502908-b50a6",
  storageBucket: "studio-5634502908-b50a6.firebasestorage.app",
  messagingSenderId: "5634502908",
  appId: "1:5634502908:web:1e1f26ab56f6281ebd9c82"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

// Petrol pump data near Alandi
const petrolPumps = [
  {
    name: 'Tuljabhavani Bharat Petroleum & CNG',
    address: 'Talekar Park, Vahile Nagar, Dudulgaon, Maharashtra 412105',
    location: {
      lat: 18.6747594,
      lng: 73.8829554
    },
    rating: 4.0,
    isOpen: true,
    hours: 'Open 24 hours',
    type: 'petrol_pump',
    services: ['Petrol', 'Diesel', 'CNG'],
    amenities: ['24/7 Service', 'Payment Options'],
    phone: '',
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    name: 'Hindustan Petroleum Corporation Limited (near Chovisawadi)',
    address: 'Gat No 117/1, Alandi Moshi Road, Haveli, Alandi Dewachi, Chovisawadi, Pune, Maharashtra 412105',
    location: {
      lat: 18.673011,
      lng: 73.8875673
    },
    rating: 4.0,
    isOpen: true,
    hours: '6:00 AM–11:00 PM',
    type: 'petrol_pump',
    services: ['Petrol', 'Diesel'],
    amenities: ['Convenience Store', 'Air Pressure'],
    phone: '',
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    name: 'Hindustan Petroleum Corporation Limited (Vishweshwar Nagar)',
    address: 'Hissa No 1, S No 148, Alandi Devachi, Vishweshwar Nagar, Chovisawadi, Haveli, Pune, Maharashtra 412105',
    location: {
      lat: 18.6678569,
      lng: 73.8905177
    },
    rating: 3.8,
    isOpen: true,
    hours: '6:00 AM–11:00 PM',
    type: 'petrol_pump',
    services: ['Petrol', 'Diesel'],
    amenities: ['ATM', 'Restroom'],
    phone: '',
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    name: 'Hindustan Petroleum Corporation Limited (Gawde Patil Petroleum)',
    address: 'Gat No 147, Alandi-Markal Rd, Khed, Dhanore, Pune, Maharashtra 412105',
    location: {
      lat: 18.6698535,
      lng: 73.9188944
    },
    rating: 4.0,
    isOpen: true,
    hours: 'Open 24 hours',
    type: 'petrol_pump',
    services: ['Petrol', 'Diesel'],
    amenities: ['24/7 Service', 'Parking'],
    phone: '',
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    name: 'BPCL Ghundare Patil petroleum MNGL CNG',
    address: 'Alandi-Markal Rd, Alandi, Pune, Maharashtra 412105',
    location: {
      lat: 18.6731521,
      lng: 73.9101024
    },
    rating: 3.9,
    isOpen: true,
    hours: '6:00 AM–11:00 PM',
    type: 'petrol_pump',
    services: ['Petrol', 'Diesel', 'CNG'],
    amenities: ['CNG Station', 'Air Pressure'],
    phone: '',
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    name: 'INDIAN OIL (Thakur Vasti)',
    address: 'Thakur Vasti, Maharashtra 412105',
    location: {
      lat: 18.6837492,
      lng: 73.9026463
    },
    rating: 3.4,
    isOpen: true,
    hours: '6:00 AM–10:00 PM',
    type: 'petrol_pump',
    services: ['Petrol', 'Diesel'],
    amenities: ['Convenience Store'],
    phone: '',
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    name: 'Bharat Petroleum Petrol & CNG Pump, RAHEE PETROLEUM',
    address: 'SOLUALANDI, Alandi-Markal Rd, Pune, Solu, Maharashtra 412105',
    location: {
      lat: 18.666481,
      lng: 73.940651
    },
    rating: 4.1,
    isOpen: true,
    hours: 'Open 24 hours',
    type: 'petrol_pump',
    services: ['Petrol', 'Diesel', 'CNG'],
    amenities: ['24/7 Service', 'Convenience Store', 'ATM'],
    phone: '',
    createdAt: new Date(),
    updatedAt: new Date()
  }
];

async function seedPetrolPumps() {
  try {
    console.log('🚀 Starting to seed petrol pump data...');
    
    // Check if collection already has data
    const existingPumps = await getDocs(collection(db, 'petrol_pumps'));
    if (existingPumps.size > 0) {
      console.log(`⚠️  Found ${existingPumps.size} existing petrol pumps in database.`);
      console.log('   Skipping seed to avoid duplicates.');
      console.log('   Delete the collection manually if you want to re-seed.');
      return;
    }

    // Add each petrol pump to Firestore
    let count = 0;
    for (const pump of petrolPumps) {
      const docRef = await addDoc(collection(db, 'petrol_pumps'), pump);
      count++;
      console.log(`✅ Added: ${pump.name} (ID: ${docRef.id})`);
    }

    console.log(`\n🎉 Successfully seeded ${count} petrol pumps to Firestore!`);
    console.log('   Collection: petrol_pumps');
    console.log('   Project: studio-5634502908-b50a6');
    
  } catch (error) {
    console.error('❌ Error seeding data:', error);
    process.exit(1);
  }
}

// Run the seeding function
seedPetrolPumps()
  .then(() => {
    console.log('\n✨ Seeding completed successfully!');
    process.exit(0);
  })
  .catch((error) => {
    console.error('💥 Fatal error:', error);
    process.exit(1);
  });
