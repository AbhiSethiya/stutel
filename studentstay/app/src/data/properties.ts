// =============================================================================
// Stutel Indore - Properties Data
// =============================================================================

export interface Owner {
  id: string;
  name: string;
  avatar: string;
  phone: string;
  email: string;
  verified: boolean;
  responseTime: string;
  memberSince: string;
  totalListings: number;
  rating: number;
  reviews: number;
}

export interface Review {
  id: string;
  author: string;
  avatar: string;
  rating: number;
  date: string;
  comment: string;
  helpful: number;
}

export interface Amenity {
  name: string;
  icon: string;
  category: 'basic' | 'comfort' | 'safety' | 'connectivity' | 'kitchen' | 'bathroom';
}

export interface RoomType {
  id: string;
  name: string;
  price: number;
  pricePeriod: 'night' | 'week' | 'month';
  size: string;
  bedType: string;
  maxOccupancy: number;
  available: boolean;
  images: string[];
  description: string;
}

export interface Property {
  id: string;
  title: string;
  type: 'single' | 'shared' | 'hostel' | 'apartment';
  description: string;
  shortDescription: string;
  location: {
    address: string;
    city: string;
    state: string;
    zipCode: string;
    country: string;
    coordinates: {
      lat: number;
      lng: number;
    };
    nearUniversity: string;
    distanceToUniversity: string;
    nearbyPlaces: {
      name: string;
      distance: string;
      type: string;
    }[];
  };
  images: string[];
  mainImage: string;
  price: {
    min: number;
    max: number;
    currency: string;
    period: 'night' | 'week' | 'month';
    deposit: number;
    utilities: 'included' | 'separate' | 'partial';
  };
  amenities: Amenity[];
  rooms: RoomType[];
  owner: Owner;
  reviews: Review[];
  rating: {
    overall: number;
    cleanliness: number;
    location: number;
    value: number;
    communication: number;
    accuracy: number;
    totalReviews: number;
  };
  availability: {
    availableFrom: string;
    minimumStay: string;
    maximumStay: string;
    instantBook: boolean;
  };
  houseRules: string[];
  features: string[];
  verified: boolean;
  featured: boolean;
  views: number;
  saved: number;
}

export const amenitiesList: Amenity[] = [
  // Basic
  { name: 'WiFi', icon: 'Wifi', category: 'connectivity' },
  { name: 'Air Conditioning', icon: 'Wind', category: 'comfort' },
  { name: 'Heating', icon: 'Flame', category: 'comfort' },
  { name: 'Hot Water', icon: 'Droplets', category: 'basic' },
  { name: 'Washing Machine', icon: 'WashingMachine', category: 'basic' },
  { name: 'Dryer', icon: 'Shirt', category: 'basic' },

  // Kitchen
  { name: 'Kitchen', icon: 'ChefHat', category: 'kitchen' },
  { name: 'Refrigerator', icon: 'Refrigerator', category: 'kitchen' },
  { name: 'Microwave', icon: 'Microwave', category: 'kitchen' },
  { name: 'Oven', icon: 'Flame', category: 'kitchen' },
  { name: 'Dishwasher', icon: 'Droplets', category: 'kitchen' },
  { name: 'Coffee Maker', icon: 'Coffee', category: 'kitchen' },

  // Bathroom
  { name: 'Private Bathroom', icon: 'Bath', category: 'bathroom' },
  { name: 'Shared Bathroom', icon: 'Bath', category: 'bathroom' },
  { name: 'Hair Dryer', icon: 'Wind', category: 'bathroom' },
  { name: 'Towels', icon: 'Shirt', category: 'bathroom' },

  // Safety
  { name: '24/7 Security', icon: 'Shield', category: 'safety' },
  { name: 'CCTV', icon: 'Video', category: 'safety' },
  { name: 'Secure Entry', icon: 'Lock', category: 'safety' },
  { name: 'Fire Extinguisher', icon: 'Flame', category: 'safety' },
  { name: 'First Aid Kit', icon: 'Heart', category: 'safety' },

  // Comfort
  { name: 'Study Desk', icon: 'BookOpen', category: 'comfort' },
  { name: 'Wardrobe', icon: 'Shirt', category: 'comfort' },
  { name: 'TV', icon: 'Tv', category: 'comfort' },
  { name: 'Gym', icon: 'Dumbbell', category: 'comfort' },
  { name: 'Swimming Pool', icon: 'Waves', category: 'comfort' },
  { name: 'Common Room', icon: 'Users', category: 'comfort' },
  { name: 'Bike Storage', icon: 'Bike', category: 'comfort' },
  { name: 'Parking', icon: 'Car', category: 'comfort' },
  { name: 'Elevator', icon: 'ArrowUpDown', category: 'comfort' },
  { name: 'Balcony', icon: 'Square', category: 'comfort' },
];

export const owners: Owner[] = [
  {
    id: 'owner1',
    name: 'Priya Sharma',
    avatar: '/images/owners/owner1.jpg',
    phone: '+91 98765 43210',
    email: 'priya@stutel.vercel.app',
    verified: true,
    responseTime: 'Within 1 hour',
    memberSince: '2019',
    totalListings: 12,
    rating: 4.8,
    reviews: 156,
  },
  {
    id: 'owner2',
    name: 'Rajesh Kumar',
    avatar: '/images/owners/owner2.jpg',
    phone: '+91 98765 43211',
    email: 'rajesh@universityhousing.in',
    verified: true,
    responseTime: 'Within 2 hours',
    memberSince: '2020',
    totalListings: 8,
    rating: 4.9,
    reviews: 89,
  },
  {
    id: 'owner3',
    name: 'Ananya Patel',
    avatar: '/images/owners/owner3.jpg',
    phone: '+91 98765 43212',
    email: 'ananya@campushomes.in',
    verified: true,
    responseTime: 'Within 30 minutes',
    memberSince: '2018',
    totalListings: 15,
    rating: 4.7,
    reviews: 203,
  },
  {
    id: 'owner4',
    name: 'Vikram Singh',
    avatar: '/images/owners/owner4.jpg',
    phone: '+91 98765 43213',
    email: 'vikram@stutel.vercel.app',
    verified: false,
    responseTime: 'Within 4 hours',
    memberSince: '2022',
    totalListings: 5,
    rating: 4.5,
    reviews: 34,
  },
  {
    id: 'owner5',
    name: 'Deepika Reddy',
    avatar: '/images/owners/owner5.jpg',
    phone: '+91 98765 43214',
    email: 'deepika@modernstudent.in',
    verified: true,
    responseTime: 'Within 1 hour',
    memberSince: '2021',
    totalListings: 9,
    rating: 4.9,
    reviews: 112,
  },
  {
    id: 'owner6',
    name: 'Arun Nair',
    avatar: '/images/owners/owner6.jpg',
    phone: '+91 98765 43215',
    email: 'arun@premiumstudent.in',
    verified: true,
    responseTime: 'Within 2 hours',
    memberSince: '2020',
    totalListings: 7,
    rating: 4.6,
    reviews: 78,
  },
];

export const reviews: Review[] = [
  {
    id: 'rev1',
    author: 'Arjun Mehta',
    avatar: '/images/reviews/reviewer1.jpg',
    rating: 5,
    date: '2024-02-15',
    comment: 'Amazing place! The room was exactly as described, super clean and the location is perfect for university. Priya was a great host, very responsive and helpful.',
    helpful: 24,
  },
  {
    id: 'rev2',
    author: 'Sneha Gupta',
    avatar: '/images/reviews/reviewer2.jpg',
    rating: 5,
    date: '2024-01-28',
    comment: 'Best student accommodation I have stayed in. Fast WiFi, great common areas, and the kitchen is well-equipped. Highly recommend!',
    helpful: 18,
  },
  {
    id: 'rev3',
    author: 'Rahul Verma',
    avatar: '/images/reviews/reviewer3.jpg',
    rating: 4,
    date: '2024-01-10',
    comment: 'Great location and value for money. The room is a bit small but perfect for one person. Building has good security.',
    helpful: 12,
  },
  {
    id: 'rev4',
    author: 'Kavya Iyer',
    avatar: '/images/reviews/reviewer4.jpg',
    rating: 5,
    date: '2023-12-20',
    comment: 'Love this place! Close to campus, grocery stores nearby, and the other students are friendly. The study room is a bonus!',
    helpful: 31,
  },
  {
    id: 'rev5',
    author: 'Aditya Joshi',
    avatar: '/images/reviews/reviewer5.jpg',
    rating: 4,
    date: '2023-12-05',
    comment: 'Good experience overall. Clean room, all amenities working. Only downside is the shared bathroom can get busy in the morning.',
    helpful: 8,
  },
];

export const properties: Property[] = [
  {
    id: 'prop1',
    title: 'HelloWorld Skyz Premium PG - Vijay Nagar',
    type: 'single',
    shortDescription: 'Cozy private room with ensuite bathroom, perfect for focused studying.',
    description: 'Experience comfortable student living in this modern single room located just minutes from DAVV Takshashila Campus campus. The room features a comfortable single bed, dedicated study desk with ergonomic chair, and plenty of natural light. The ensuite bathroom offers privacy and convenience. High-speed WiFi throughout the building ensures you can study and stream without interruption. The building includes a shared kitchen, laundry facilities, and a common study room. Perfect for students who value their privacy and need a quiet space for focused work.',
    location: {
      address: 'Vijay Nagar, Near Scheme 54',
      city: 'Indore',
      state: 'Madhya Pradesh',
      zipCode: '452010',
      country: 'India',
      coordinates: { lat: 22.7533, lng: 75.8937 },
      nearUniversity: 'DAVV Takshashila Campus',
      distanceToUniversity: '0.5 km',
      nearbyPlaces: [
        { name: 'DAVV Takshashila Campus Library', distance: '0.4 km', type: 'academic' },
        { name: 'Vijay Nagar Square', distance: '0.8 km', type: 'transport' },
        { name: '56 Dukan', distance: '1.0 km', type: 'dining' },
        { name: 'Bombay Hospital', distance: '2.5 km', type: 'health' },
        { name: 'C21 Mall', distance: '4.0 km', type: 'shopping' },
        { name: 'Meghdoot Garden', distance: '0.6 km', type: 'recreation' },
      ],
    },
    images: [
      '/images/room-single.jpg',
      '/images/properties/prop1-2.jpg',
      '/images/properties/prop1-3.jpg',
      '/images/properties/prop1-4.jpg',
    ],
    mainImage: '/images/room-single.jpg',
    price: {
      min: 15000,
      max: 15000,
      currency: '₹',
      period: 'month',
      deposit: 30000,
      utilities: 'included',
    },
    amenities: [
      amenitiesList[0], // WiFi
      amenitiesList[3], // Hot Water
      amenitiesList[5], // Dryer
      amenitiesList[6], // Kitchen
      amenitiesList[12], // Private Bathroom
      amenitiesList[16], // 24/7 Security
      amenitiesList[19], // Study Desk
      amenitiesList[20], // Wardrobe
    ],
    rooms: [
      {
        id: 'room1-1',
        name: 'Standard Single',
        price: 15000,
        pricePeriod: 'month',
        size: '15 sqm',
        bedType: 'Single Bed',
        maxOccupancy: 1,
        available: true,
        images: ['/images/room-single.jpg'],
        description: 'Cozy single room with study area and private bathroom',
      },
    ],
    owner: owners[0],
    reviews: reviews.slice(0, 3),
    rating: {
      overall: 4.8,
      cleanliness: 4.9,
      location: 5.0,
      value: 4.7,
      communication: 4.8,
      accuracy: 4.9,
      totalReviews: 156,
    },
    availability: {
      availableFrom: '2024-04-01',
      minimumStay: '3 months',
      maximumStay: '12 months',
      instantBook: true,
    },
    houseRules: [
      'No smoking inside the property',
      'No pets allowed',
      'Quiet hours from 10 PM to 7 AM',
      'Guests must be registered',
      'Keep common areas clean',
    ],
    features: ['Private Bathroom', 'Study Desk', 'High-Speed WiFi', 'All Bills Included'],
    verified: true,
    featured: true,
    views: 1245,
    saved: 89,
  },
  {
    id: 'prop2',
    title: 'Meenu Girls Hostel - Geeta Bhawan',
    type: 'shared',
    shortDescription: 'Spacious shared apartment with 2 bedrooms, shared kitchen and living area.',
    description: 'Live with a roommate in this comfortable 2-bedroom apartment near SGSITS College North Campus. Each bedroom is furnished with a bed, desk, and wardrobe. The shared spaces include a fully-equipped kitchen, cozy living room with TV, and a shared bathroom. The apartment is in a secure building with keyless entry and 24/7 security. Great for students who want to save on rent while still having their own private space. Located within walking distance to campus and local amenities.',
    location: {
      address: 'Geeta Bhawan Square',
      city: 'Indore',
      state: 'Madhya Pradesh',
      zipCode: '452001',
      country: 'India',
      coordinates: { lat: 22.7114, lng: 75.8487 },
      nearUniversity: 'SGSITS College',
      distanceToUniversity: '0.8 km',
      nearbyPlaces: [
        { name: 'Prestige Institute', distance: '0.5 km', type: 'academic' },
        { name: 'Geeta Bhawan Market', distance: '0.3 km', type: 'shopping' },
        { name: 'Palasia Square', distance: '0.7 km', type: 'transport' },
        { name: 'Chappan Dukan', distance: '0.4 km', type: 'dining' },
        { name: 'Palasia Selfie Point', distance: '0.5 km', type: 'recreation' },
      ],
    },
    images: [
      '/images/room-shared.jpg',
      '/images/properties/prop2-2.jpg',
      '/images/properties/prop2-3.jpg',
    ],
    mainImage: '/images/room-shared.jpg',
    price: {
      min: 8000,
      max: 8000,
      currency: '₹',
      period: 'month',
      deposit: 16000,
      utilities: 'included',
    },
    amenities: [
      amenitiesList[0], // WiFi
      amenitiesList[1], // AC
      amenitiesList[4], // Washing Machine
      amenitiesList[6], // Kitchen
      amenitiesList[7], // Refrigerator
      amenitiesList[8], // Microwave
      amenitiesList[13], // Shared Bathroom
      amenitiesList[16], // 24/7 Security
      amenitiesList[19], // Study Desk
      amenitiesList[21], // TV
      amenitiesList[23], // Common Room
    ],
    rooms: [
      {
        id: 'room2-1',
        name: 'Bedroom 1',
        price: 8000,
        pricePeriod: 'month',
        size: '12 sqm',
        bedType: 'Single Bed',
        maxOccupancy: 1,
        available: true,
        images: ['/images/room-shared.jpg'],
        description: 'Bright bedroom with window facing the park',
      },
      {
        id: 'room2-2',
        name: 'Bedroom 2',
        price: 8000,
        pricePeriod: 'month',
        size: '12 sqm',
        bedType: 'Single Bed',
        maxOccupancy: 1,
        available: false,
        images: ['/images/room-shared.jpg'],
        description: 'Cozy bedroom with built-in wardrobe',
      },
    ],
    owner: owners[1],
    reviews: reviews.slice(1, 4),
    rating: {
      overall: 4.6,
      cleanliness: 4.5,
      location: 4.8,
      value: 4.9,
      communication: 4.7,
      accuracy: 4.6,
      totalReviews: 89,
    },
    availability: {
      availableFrom: '2024-03-15',
      minimumStay: '6 months',
      maximumStay: '12 months',
      instantBook: false,
    },
    houseRules: [
      'No smoking',
      'No pets',
      'Respect roommate privacy',
      'Clean up after using kitchen',
      'No loud music after 11 PM',
    ],
    features: ['Shared Living Space', 'Fully Equipped Kitchen', 'In-unit Laundry', 'Close to Campus'],
    verified: true,
    featured: true,
    views: 892,
    saved: 67,
  },
  {
    id: 'prop3',
    title: 'Happy Boys Hostel - Bhanwar Kua',
    type: 'hostel',
    shortDescription: 'Vibrant student hostel with private rooms, shared facilities, and great community.',
    description: 'Join a community of students in this vibrant hostel in Koramangala, Bangalore. Choose from private or shared rooms, all with access to top-notch shared facilities including a modern kitchen, study lounges, game room, and rooftop terrace. The hostel organizes regular social events, making it easy to meet new friends. With 24/7 reception, secure keycard access, and cleaning services, you can focus on your studies while we take care of the rest. Located near Renaissance University and IIM Indore.',
    location: {
      address: 'Bhanwar Kua Square',
      city: 'Indore',
      state: 'Madhya Pradesh',
      zipCode: '452001',
      country: 'India',
      coordinates: { lat: 22.6567, lng: 75.8234 },
      nearUniversity: 'Renaissance University',
      distanceToUniversity: '1.5 km',
      nearbyPlaces: [
        { name: 'Renaissance University', distance: '1.5 km', type: 'academic' },
        { name: 'IIM Indore', distance: '3.0 km', type: 'academic' },
        { name: 'Bhawarkua Chauraha', distance: '1.0 km', type: 'transport' },
        { name: 'Bhawarkua Market', distance: '2.0 km', type: 'shopping' },
        { name: 'AB Road', distance: '0.5 km', type: 'dining' },
        { name: 'Apple Hospital', distance: '2.5 km', type: 'health' },
      ],
    },
    images: [
      '/images/room-hostel.jpg',
      '/images/properties/prop3-2.jpg',
      '/images/properties/prop3-3.jpg',
      '/images/properties/prop3-4.jpg',
    ],
    mainImage: '/images/room-hostel.jpg',
    price: {
      min: 6000,
      max: 9000,
      currency: '₹',
      period: 'month',
      deposit: 12000,
      utilities: 'included',
    },
    amenities: [
      amenitiesList[0], // WiFi
      amenitiesList[1], // AC
      amenitiesList[4], // Washing Machine
      amenitiesList[6], // Kitchen
      amenitiesList[9], // Oven
      amenitiesList[10], // Dishwasher
      amenitiesList[13], // Shared Bathroom
      amenitiesList[16], // 24/7 Security
      amenitiesList[17], // CCTV
      amenitiesList[19], // Study Desk
      amenitiesList[22], // Gym
      amenitiesList[24], // Bike Storage
      amenitiesList[25], // Elevator
    ],
    rooms: [
      {
        id: 'room3-1',
        name: 'Private Room',
        price: 9000,
        pricePeriod: 'month',
        size: '10 sqm',
        bedType: 'Single Bed',
        maxOccupancy: 1,
        available: true,
        images: ['/images/room-hostel.jpg'],
        description: 'Private room with shared bathroom access',
      },
      {
        id: 'room3-2',
        name: 'Shared Room (4 beds)',
        price: 6000,
        pricePeriod: 'month',
        size: '20 sqm',
        bedType: 'Bunk Bed',
        maxOccupancy: 1,
        available: true,
        images: ['/images/room-hostel.jpg'],
        description: 'Shared room with 3 other students',
      },
    ],
    owner: owners[2],
    reviews: reviews.slice(0, 5),
    rating: {
      overall: 4.7,
      cleanliness: 4.6,
      location: 4.9,
      value: 4.8,
      communication: 4.7,
      accuracy: 4.7,
      totalReviews: 203,
    },
    availability: {
      availableFrom: '2024-03-01',
      minimumStay: '1 month',
      maximumStay: '12 months',
      instantBook: true,
    },
    houseRules: [
      'No smoking in rooms',
      'No alcohol in common areas',
      'Respect quiet hours 11 PM - 7 AM',
      'No overnight guests without permission',
      'Participate in cleaning roster',
    ],
    features: ['Community Events', 'Rooftop Terrace', 'Game Room', 'Study Lounges', 'Cleaning Service'],
    verified: true,
    featured: false,
    views: 2134,
    saved: 156,
  },
  {
    id: 'prop4',
    title: 'GetSetHome-Niwaas Unisex PG - MR 10',
    type: 'apartment',
    shortDescription: 'Fully-equipped studio with kitchenette, private bathroom, and premium amenities.',
    description: 'Experience independent living in this premium studio apartment in Powai, Mumbai. The open-plan space includes a comfortable sleeping area, fully-equipped kitchenette with appliances, and a modern private bathroom. Large windows provide plenty of natural light and city views. The building features a gym, rooftop terrace, and secure bike storage. Perfect for students of NMIMS Indore and nearby colleges. All utilities included in the rent.',
    location: {
      address: 'MR 10 Road, Super Corridor',
      city: 'Indore',
      state: 'Madhya Pradesh',
      zipCode: '452010',
      country: 'India',
      coordinates: { lat: 22.6841, lng: 75.8012 },
      nearUniversity: 'NMIMS Indore',
      distanceToUniversity: '1.0 km',
      nearbyPlaces: [
        { name: 'NMIMS Indore', distance: '1.0 km', type: 'academic' },
        { name: 'Aurbindo Hospital', distance: '0.5 km', type: 'health' },
        { name: 'Phoenix Citadel Mall', distance: '3.0 km', type: 'shopping' },
        { name: 'TCS Square', distance: '0.8 km', type: 'recreation' },
        { name: 'Bapat Square Market', distance: '0.3 km', type: 'shopping' },
      ],
    },
    images: [
      '/images/room-apartment.jpg',
      '/images/properties/prop4-2.jpg',
      '/images/properties/prop4-3.jpg',
    ],
    mainImage: '/images/room-apartment.jpg',
    price: {
      min: 25000,
      max: 25000,
      currency: '₹',
      period: 'month',
      deposit: 50000,
      utilities: 'included',
    },
    amenities: [
      amenitiesList[0], // WiFi
      amenitiesList[1], // AC
      amenitiesList[2], // Heating
      amenitiesList[3], // Hot Water
      amenitiesList[4], // Washing Machine
      amenitiesList[6], // Kitchen
      amenitiesList[7], // Refrigerator
      amenitiesList[8], // Microwave
      amenitiesList[11], // Coffee Maker
      amenitiesList[12], // Private Bathroom
      amenitiesList[16], // 24/7 Security
      amenitiesList[19], // Study Desk
      amenitiesList[20], // Wardrobe
      amenitiesList[21], // TV
      amenitiesList[22], // Gym
      amenitiesList[25], // Elevator
      amenitiesList[26], // Balcony
    ],
    rooms: [
      {
        id: 'room4-1',
        name: 'Deluxe Studio',
        price: 25000,
        pricePeriod: 'month',
        size: '30 sqm',
        bedType: 'Double Bed',
        maxOccupancy: 2,
        available: true,
        images: ['/images/room-apartment.jpg'],
        description: 'Spacious studio with city views and balcony access',
      },
    ],
    owner: owners[4],
    reviews: reviews.slice(2, 5),
    rating: {
      overall: 4.9,
      cleanliness: 5.0,
      location: 4.8,
      value: 4.6,
      communication: 4.9,
      accuracy: 4.9,
      totalReviews: 112,
    },
    availability: {
      availableFrom: '2024-04-15',
      minimumStay: '6 months',
      maximumStay: '12 months',
      instantBook: true,
    },
    houseRules: [
      'No smoking',
      'Small pets allowed with deposit',
      'No parties without prior approval',
      'Maintain cleanliness',
      'Report maintenance issues promptly',
    ],
    features: ['Kitchenette', 'Private Bathroom', 'City Views', 'Balcony', 'Building Gym', 'All Inclusive'],
    verified: true,
    featured: true,
    views: 1567,
    saved: 234,
  },
  {
    id: 'prop5',
    title: 'Stanza Living Riga House - Mahalaxmi Nagar',
    type: 'shared',
    shortDescription: 'Affordable room in a 4-bedroom student house with shared kitchen and garden.',
    description: 'Join a friendly household in this charming 4-bedroom student house in Viman Nagar, Pune. The room is furnished with a comfortable bed, desk, and wardrobe. Share a modern kitchen, two bathrooms, and a lovely garden perfect for evening chai. The house has a warm, community feel with housemates who often study together. Located near Medicaps University and Indore Airport (IDR). Great value for money with all bills included.',
    location: {
      address: 'Mahalaxmi Nagar',
      city: 'Indore',
      state: 'Madhya Pradesh',
      zipCode: '452010',
      country: 'India',
      coordinates: { lat: 22.7340, lng: 75.8640 },
      nearUniversity: 'Medicaps University',
      distanceToUniversity: '2.0 km',
      nearbyPlaces: [
        { name: 'Medicaps University', distance: '2.0 km', type: 'academic' },
        { name: 'Mangal City Mall', distance: '0.5 km', type: 'shopping' },
        { name: 'Indore Airport (IDR)', distance: '2.5 km', type: 'transport' },
        { name: 'Khajrana Ganesh Temple', distance: '1.5 km', type: 'culture' },
        { name: 'TI Mall', distance: '0.8 km', type: 'entertainment' },
      ],
    },
    images: [
      '/images/properties/prop5-1.jpg',
      '/images/properties/prop5-2.jpg',
      '/images/properties/prop5-3.jpg',
    ],
    mainImage: '/images/properties/prop5-1.jpg',
    price: {
      min: 7000,
      max: 7000,
      currency: '₹',
      period: 'month',
      deposit: 14000,
      utilities: 'included',
    },
    amenities: [
      amenitiesList[0], // WiFi
      amenitiesList[2], // Heating
      amenitiesList[4], // Washing Machine
      amenitiesList[6], // Kitchen
      amenitiesList[7], // Refrigerator
      amenitiesList[13], // Shared Bathroom
      amenitiesList[18], // Secure Entry
      amenitiesList[19], // Study Desk
      amenitiesList[20], // Wardrobe
      amenitiesList[24], // Bike Storage
    ],
    rooms: [
      {
        id: 'room5-1',
        name: 'Garden View Room',
        price: 7000,
        pricePeriod: 'month',
        size: '14 sqm',
        bedType: 'Single Bed',
        maxOccupancy: 1,
        available: true,
        images: ['/images/properties/prop5-1.jpg'],
        description: 'Bright room overlooking the garden',
      },
    ],
    owner: owners[3],
    reviews: reviews.slice(0, 2),
    rating: {
      overall: 4.5,
      cleanliness: 4.4,
      location: 4.6,
      value: 4.8,
      communication: 4.5,
      accuracy: 4.5,
      totalReviews: 34,
    },
    availability: {
      availableFrom: '2024-03-20',
      minimumStay: '3 months',
      maximumStay: '12 months',
      instantBook: false,
    },
    houseRules: [
      'No smoking indoors',
      'No pets',
      'Share cleaning duties',
      'Respect housemates',
      'Garden use until 9 PM',
    ],
    features: ['Garden Access', 'Friendly Housemates', 'All Bills Included', 'Bike Storage'],
    verified: false,
    featured: false,
    views: 567,
    saved: 45,
  },
  {
    id: 'prop6',
    title: 'Apple Blossom Shelters - Scheme 78',
    type: 'hostel',
    shortDescription: 'Purpose-built student residence with en-suite rooms and excellent facilities.',
    description: 'Live in a purpose-built student residence designed for academic success in Guindy, Chennai. Each room has its own private bathroom, while premium facilities include multiple study rooms, a cinema room, gym, and regular social events. The residence staff organize workshops, movie nights, and networking events. With high-speed internet throughout, 24/7 security, and on-site maintenance, you can focus entirely on your studies. Located near Holkar Science College and New Digamber Public School.',
    location: {
      address: 'Scheme No 78, Vijay Nagar',
      city: 'Indore',
      state: 'Madhya Pradesh',
      zipCode: '452010',
      country: 'India',
      coordinates: { lat: 22.5975, lng: 75.5741 },
      nearUniversity: 'Holkar Science College',
      distanceToUniversity: '1.0 km',
      nearbyPlaces: [
        { name: 'Holkar Science College', distance: '1.0 km', type: 'academic' },
        { name: 'New Digamber Public School', distance: '2.5 km', type: 'academic' },
        { name: 'Guindy Metro', distance: '1.5 km', type: 'transport' },
        { name: 'Mangal City Mall', distance: '3.0 km', type: 'shopping' },
        { name: 'Brilliant Convention Centre', distance: '0.8 km', type: 'recreation' },
      ],
    },
    images: [
      '/images/properties/prop6-1.jpg',
      '/images/properties/prop6-2.jpg',
      '/images/properties/prop6-3.jpg',
      '/images/properties/prop6-4.jpg',
    ],
    mainImage: '/images/properties/prop6-1.jpg',
    price: {
      min: 18000,
      max: 22000,
      currency: '₹',
      period: 'month',
      deposit: 36000,
      utilities: 'included',
    },
    amenities: [
      amenitiesList[0], // WiFi
      amenitiesList[1], // AC
      amenitiesList[2], // Heating
      amenitiesList[4], // Washing Machine
      amenitiesList[6], // Kitchen
      amenitiesList[10], // Dishwasher
      amenitiesList[12], // Private Bathroom
      amenitiesList[16], // 24/7 Security
      amenitiesList[17], // CCTV
      amenitiesList[19], // Study Desk
      amenitiesList[20], // Wardrobe
      amenitiesList[21], // TV
      amenitiesList[22], // Gym
      amenitiesList[23], // Common Room
      amenitiesList[25], // Elevator
    ],
    rooms: [
      {
        id: 'room6-1',
        name: 'Standard En-suite',
        price: 18000,
        pricePeriod: 'month',
        size: '16 sqm',
        bedType: 'Single Bed',
        maxOccupancy: 1,
        available: true,
        images: ['/images/properties/prop6-1.jpg'],
        description: 'Standard room with private bathroom',
      },
      {
        id: 'room6-2',
        name: 'Premium En-suite',
        price: 22000,
        pricePeriod: 'month',
        size: '20 sqm',
        bedType: 'Small Double',
        maxOccupancy: 1,
        available: true,
        images: ['/images/properties/prop6-2.jpg'],
        description: 'Larger room with city views',
      },
    ],
    owner: owners[5],
    reviews: reviews.slice(1, 5),
    rating: {
      overall: 4.6,
      cleanliness: 4.7,
      location: 4.9,
      value: 4.5,
      communication: 4.6,
      accuracy: 4.6,
      totalReviews: 78,
    },
    availability: {
      availableFrom: '2024-04-01',
      minimumStay: '3 months',
      maximumStay: '12 months',
      instantBook: true,
    },
    houseRules: [
      'No smoking',
      'No candles or incense',
      'Quiet hours 11 PM - 7 AM',
      'Register all guests',
      'Follow fire safety guidelines',
    ],
    features: ['En-suite Bathroom', 'Study Rooms', 'Cinema Room', 'Regular Events', 'On-site Gym'],
    verified: true,
    featured: true,
    views: 1890,
    saved: 178,
  },
];

export const getPropertyById = (id: string, propertiesList: Property[] = properties): Property | undefined => {
  return propertiesList.find(p => p.id === id);
};

export const getPropertiesByType = (type: Property['type'], propertiesList: Property[] = properties): Property[] => {
  return propertiesList.filter(p => p.type === type);
};

export const getFeaturedProperties = (propertiesList: Property[] = properties): Property[] => {
  return propertiesList.filter(p => p.featured);
};

export const getPropertiesByPriceRange = (min: number, max: number, propertiesList: Property[] = properties): Property[] => {
  return propertiesList.filter(p => p.price.min >= min && p.price.max <= max);
};

// Helper for fuzzy matching (char-level similarity)
const stringSimilarity = (s1: string, s2: string): number => {
  if (s1 === s2) return 1;
  if (s1.length < 3 || s2.length < 3) return s1.includes(s2) || s2.includes(s1) ? 0.8 : 0;
  
  const longer = s1.length > s2.length ? s1 : s2;
  const shorter = s1.length > s2.length ? s2 : s1;
  
  if (longer.includes(shorter)) return 0.9;
  
  // Simple edit distance estimate
  let matches = 0;
  for (let i = 0; i < shorter.length; i++) {
    if (longer.includes(shorter[i])) matches++;
  }
  return matches / longer.length;
};

export const searchProperties = (query: string, propertiesList: Property[] = properties): Property[] => {
  if (!query.trim()) return propertiesList;

  const rawTokens = query.toLowerCase().split(/\s+/).filter(t => t.length > 0);
  // Filter out tiny common words if we have other tokens
  const stopwords = ['in', 'near', 'at', 'for', 'the', 'is', 'and'];
  const tokens = rawTokens.length > 1 ? rawTokens.filter(t => !stopwords.includes(t)) : rawTokens;

  const scoredProperties = propertiesList.map(p => {
    let score = 0;
    let matchedTokenCount = 0;

    const data = {
      title: p.title.toLowerCase(),
      univ: p.location.nearUniversity.toLowerCase(),
      area: p.location.address.toLowerCase(),
      city: p.location.city.toLowerCase(),
      type: p.type.toLowerCase(),
      amenities: p.amenities.map(a => a.name.toLowerCase()),
      desc: p.description.toLowerCase() + ' ' + p.shortDescription.toLowerCase()
    };

    tokens.forEach(token => {
      let isTokenMatched = false;

      // 1. Primary Matches (High Weight)
      if (data.title.includes(token)) {
        score += 150;
        isTokenMatched = true;
        if (data.title.startsWith(token)) score += 50;
      } else if (stringSimilarity(data.title, token) > 0.8) {
        score += 80;
        isTokenMatched = true;
      }

      if (data.univ.includes(token)) {
        score += 120;
        isTokenMatched = true;
      } else if (stringSimilarity(data.univ, token) > 0.8) {
        score += 70;
        isTokenMatched = true;
      }

      // 2. Location matches
      if (data.area.includes(token) || data.city.includes(token)) {
        score += 60;
        isTokenMatched = true;
      }

      // 3. Category/Type matches
      if (data.type.includes(token)) {
        score += 80;
        isTokenMatched = true;
      }

      // 4. Feature matches (Amenities)
      if (data.amenities.some(a => a.includes(token))) {
        score += 40;
        isTokenMatched = true;
      }

      // 5. Context matches (Description)
      if (data.desc.includes(token)) {
        score += 10;
        isTokenMatched = true;
      }

      if (isTokenMatched) matchedTokenCount++;
    });

    // --- Optimization: COVERAGE BOOST ---
    // If a property matches ALL search tokens, give it a massive boost
    if (matchedTokenCount === tokens.length && tokens.length > 1) {
      score *= 2;
    } else if (matchedTokenCount === 0) {
      score = 0;
    }

    // --- Optimization: QUALITY SIGNALS ---
    if (score > 0) {
      if (p.verified) score += 20;
      score += (p.rating.overall * 5);
      if (p.featured) score += 50;
    }

    return { property: p, score };
  });

  return scoredProperties
    .filter(item => item.score > 0)
    .sort((a, b) => b.score - a.score)
    .map(item => item.property);
};

export const getSearchSuggestions = (query: string, propertiesList: Property[] = properties): string[] => {
  if (!query.trim() || query.length < 2) return [];
  const lowerQuery = query.toLowerCase();
  
  const locSuggestions = new Set<string>();
  const univSuggestions = new Set<string>();
  const featureSuggestions = new Set<string>();

  propertiesList.forEach(p => {
    // Universities
    if (p.location.nearUniversity.toLowerCase().includes(lowerQuery)) {
      univSuggestions.add(p.location.nearUniversity);
    }

    // Locations
    if (p.location.city.toLowerCase().includes(lowerQuery)) {
      locSuggestions.add(p.location.city);
    }
    
    const parts = p.location.address.split(',');
    const area = parts.find(part => part.toLowerCase().includes(lowerQuery))?.trim();
    if (area) locSuggestions.add(area);

    // Amenities/Features
    p.amenities.forEach(a => {
      if (a.name.toLowerCase().includes(lowerQuery)) {
        featureSuggestions.add(a.name);
      }
    });

    if (p.type.toLowerCase().includes(lowerQuery)) {
      featureSuggestions.add(p.type.charAt(0).toUpperCase() + p.type.slice(1));
    }
  });

  // Combine with ranking
  return [
    ...Array.from(univSuggestions).slice(0, 3),
    ...Array.from(locSuggestions).slice(0, 3),
    ...Array.from(featureSuggestions).slice(0, 3)
  ].slice(0, 8);
};

export const filterProperties = (filters: {
  type?: Property['type'] | 'all';
  minPrice?: number;
  maxPrice?: number;
  amenities?: string[];
  instantBook?: boolean;
  verified?: boolean;
}, propertiesList: Property[] = properties): Property[] => {
  return propertiesList.filter(p => {
    if (filters.type && filters.type !== 'all' && p.type !== filters.type) return false;
    if (filters.minPrice && p.price.max < filters.minPrice) return false;
    if (filters.maxPrice && p.price.min > filters.maxPrice) return false;
    if (filters.instantBook && !p.availability.instantBook) return false;
    if (filters.verified && !p.verified) return false;
    if (filters.amenities && filters.amenities.length > 0) {
      const hasAllAmenities = filters.amenities.every(amenity =>
        p.amenities.some(a => a.name === amenity)
      );
      if (!hasAllAmenities) return false;
    }
    return true;
  });
};
