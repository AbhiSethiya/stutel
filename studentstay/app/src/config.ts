// =============================================================================
// Stutel Indore - Configuration
// =============================================================================

// -----------------------------------------------------------------------------
// Site Config
// -----------------------------------------------------------------------------
export interface SiteConfig {
  title: string;
  description: string;
  language: string;
  keywords: string;
  ogImage: string;
  canonical: string;
}

export const siteConfig: SiteConfig = {
  title: "Stutel Indore - Find Your Perfect Student Accommodation",
  description: "Discover affordable rooms, hostels, and student housing near top Indore universities. Easy booking, verified listings, and secure payments across Vijay Nagar, Bhawarkua, Palasia, and MR 10 and more.",
  language: "en",
  keywords: "Student Accommodation Indore, student rooms Indore, hostel booking Indore, university housing Indore, student flats Indore, DAVV hostel, SGSITS accommodation",
  ogImage: "/images/og-image.jpg",
  canonical: "https://stutel.in",
};

// -----------------------------------------------------------------------------
// Navigation Config
// -----------------------------------------------------------------------------
export interface NavDropdownItem {
  name: string;
  href: string;
}

export interface NavLink {
  name: string;
  href: string;
  icon: string;
  dropdown?: NavDropdownItem[];
}

export interface NavigationConfig {
  brandName: string;
  brandSubname: string;
  tagline: string;
  navLinks: NavLink[];
  ctaButtonText: string;
}

export const navigationConfig: NavigationConfig = {
  brandName: "Stutel",
  brandSubname: "",
  tagline: "",
  navLinks: [
    { name: "Home", href: "#home", icon: "Home" },
    {
      name: "Properties",
      href: "#properties",
      icon: "Building2",
      dropdown: [
        { name: "Single Rooms", href: "#properties" },
        { name: "Shared Rooms", href: "#properties" },
        { name: "Hostels", href: "#properties" },
        { name: "Apartments", href: "#properties" },
      ]
    },
    { name: "Cities", href: "#cities", icon: "MapPin" },
    { name: "How It Works", href: "#how-it-works", icon: "BookOpen" },
    { name: "Tips", href: "/blog", icon: "Newspaper" },
    { name: "Reviews", href: "#reviews", icon: "Users" },
    { name: "Contact", href: "#contact", icon: "Mail" },
  ],
  ctaButtonText: "Find a Room",
};

// -----------------------------------------------------------------------------
// Preloader Config
// -----------------------------------------------------------------------------
export interface PreloaderConfig {
  brandName: string;
  brandSubname: string;
  yearText: string;
}

export const preloaderConfig: PreloaderConfig = {
  brandName: "Stutel",
  brandSubname: "इन्दौर",
  yearText: "Est. 2024",
};

// -----------------------------------------------------------------------------
// Hero Config
// -----------------------------------------------------------------------------
export interface HeroStat {
  value: number;
  suffix: string;
  label: string;
}

export interface HeroConfig {
  scriptText: string;
  mainTitle: string;
  ctaButtonText: string;
  ctaTarget: string;
  stats: HeroStat[];
  decorativeText: string;
  backgroundImage: string;
}

export const heroConfig: HeroConfig = {
  scriptText: "Your Journey Starts Here",
  mainTitle: "Find Your Perfect\nStudent Home in Indore",
  ctaButtonText: "Explore Properties",
  ctaTarget: "#properties",
  stats: [
    { value: 5000, suffix: "+", label: "Rooms Available" },
    { value: 50, suffix: "+", label: "University Areas" },
    { value: 98, suffix: "%", label: "Student Satisfaction" },
    { value: 24, suffix: "h", label: "Booking Support" },
  ],
  decorativeText: "Student Accommodation Indore",
  backgroundImage: "/images/christina-radevich-fgLen78-7ro-unsplash.jpg",
};

// -----------------------------------------------------------------------------
// Room Types Config - Used for Room Showcase
// -----------------------------------------------------------------------------
export interface RoomType {
  id: string;
  name: string;
  subtitle: string;
  year: string;
  image: string;
  filter: string;
  glowColor: string;
  description: string;
  suitability: string;
  size: string;
  bathroomType: string;
  occupancy: string;
}

export interface RoomTypeFeature {
  icon: string;
  title: string;
  description: string;
}

export interface RoomTypeQuote {
  text: string;
  attribution: string;
  prefix: string;
}

export interface RoomTypesConfig {
  scriptText: string;
  subtitle: string;
  mainTitle: string;
  roomTypes: RoomType[];
  features: RoomTypeFeature[];
  quote: RoomTypeQuote;
}

export const roomTypesConfig: RoomTypesConfig = {
  scriptText: "Browse Our Selection",
  subtitle: "ROOM TYPES",
  mainTitle: "Find Your Ideal Space",
  roomTypes: [
    {
      id: "single",
      name: "Single Room",
      subtitle: "Private & Peaceful",
      year: "From ₹8,000",
      image: "/images/room-single.jpg",
      filter: "",
      glowColor: "bg-blue-500/20",
      description: "Enjoy complete privacy in our comfortable single rooms. Perfect for focused study time and personal space. Each room comes with a study desk, wardrobe, and high-speed WiFi.",
      suitability: "Ideal for introverts and serious students",
      size: "12-18 sqm",
      bathroomType: "Private/Shared Bathroom",
      occupancy: "Available Now",
    },
    {
      id: "shared",
      name: "Shared Room",
      subtitle: "Social & Affordable",
      year: "From ₹5,000",
      image: "/images/room-shared.jpg",
      filter: "brightness(1.1)",
      glowColor: "bg-green-500/20",
      description: "Share your space with like-minded students. Our shared rooms offer the perfect balance of social interaction and personal space at an affordable price.",
      suitability: "Great for making friends and saving money",
      size: "15-25 sqm",
      bathroomType: "Shared Bathroom",
      occupancy: "2-4 Roommates",
    },
    {
      id: "hostel",
      name: "Student Hostel",
      subtitle: "Community Living",
      year: "From ₹4,000",
      image: "/images/room-hostel.jpg",
      filter: "brightness(1.15) sepia(0.2)",
      glowColor: "bg-orange-500/20",
      description: "Experience vibrant student community life in our hostels. With shared kitchens, common areas, and organized events, you'll never feel alone.",
      suitability: "Perfect for social butterflies",
      size: "Dormitory Style",
      bathroomType: "Common Facilities",
      occupancy: "Meals Available",
    },
    {
      id: "apartment",
      name: "Studio Apartment",
      subtitle: "Independent Living",
      year: "From ₹18,000",
      image: "/images/room-apartment.jpg",
      filter: "brightness(1.2) contrast(1.1)",
      glowColor: "bg-purple-500/20",
      description: "Your own self-contained apartment with kitchenette, private bathroom, and living space. Experience true independence while staying close to campus.",
      suitability: "Best for graduate students and couples",
      size: "20-35 sqm",
      bathroomType: "Full Kitchen",
      occupancy: "Premium Option",
    },
  ],
  features: [
    { icon: "Sparkles", title: "High-Speed WiFi", description: "Fiber internet in every room" },
    { icon: "Shield", title: "24/7 Security", description: "CCTV and secure access control" },
    { icon: "Clock", title: "All Bills Included", description: "Electricity, water, and WiFi" },
    { icon: "Home", title: "Housekeeping", description: "Weekly cleaning of common areas" },
  ],
  quote: {
    text: "Finding accommodation was the most stressful part of starting university. Stutel made it so easy - I found my perfect room in just two days!",
    attribution: "Sneha Gupta, DU Student",
    prefix: "Student Story",
  },
};

// -----------------------------------------------------------------------------
// Locations Carousel Config - Used for Location Carousel
// -----------------------------------------------------------------------------
export interface CarouselSlide {
  image: string;
  title: string;
  subtitle: string;
  area: string;
  unit: string;
  description: string;
}

export interface LocationsCarouselConfig {
  scriptText: string;
  subtitle: string;
  mainTitle: string;
  locationTag: string;
  slides: CarouselSlide[];
}

export const locationsCarouselConfig: LocationsCarouselConfig = {
  scriptText: "Popular Localities",
  subtitle: "TOP STUDENT NEIGHBORHOODS",
  mainTitle: "Accommodation Near Top Indore Universities",
  locationTag: "Prime Indore Locations",
  slides: [
    {
      image: "https://images.unsplash.com/photo-1592280771190-3e2e4d571952?auto=format&fit=crop&q=80&w=1000",
      title: "Medicaps University",
      subtitle: "Rau, Indore",
      area: "300+",
      unit: "Rooms Nearby",
      description: "Convenient student housing near the Medicaps campus. Find PGs and hostels with easy access to university facilities and local transport.",
    },
    {
      image: "https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&q=80&w=1000",
      title: "SGSITS",
      subtitle: "Yashwant Niwas Road",
      area: "500+",
      unit: "Rooms Nearby",
      description: "Live in the pulse of Indore center. Accommodations near Shri Govindram Seksaria Institute of Technology and Science, perfectly located for focused studies.",
    },
    {
      image: "https://images.unsplash.com/photo-1541339907198-e08756ebafe3?auto=format&fit=crop&q=80&w=1000",
      title: "DAVV Takshashila",
      subtitle: "Bhawarkua Hub",
      area: "600+",
      unit: "Rooms Nearby",
      description: "The heart of Indore's student culture. Stay near DAVV's main campus and the city's largest coaching ecosystem at Bhawarkua.",
    },
    {
      image: "https://images.unsplash.com/photo-1523050853064-dbad3e249931?auto=format&fit=crop&q=80&w=1000",
      title: "NMIMS Indore",
      subtitle: "Super Corridor",
      area: "400+",
      unit: "Rooms Nearby",
      description: "Modern, secure student apartments and hostels along Indore's developing IT hub and Super Corridor. Ideal for NMIMS students.",
    },
    {
      image: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&q=80&w=1000",
      title: "IPS Academy",
      subtitle: "Rajendra Nagar",
      area: "450+",
      unit: "Rooms Nearby",
      description: "Find high-quality student housing near IPS Academy. Close to Rajendra Nagar hub with great connectivity to city centers.",
    },
    {
      image: "https://images.unsplash.com/photo-1527891751199-7225231a68dd?auto=format&fit=crop&q=80&w=1000",
      title: "SAGE University",
      subtitle: "Kailod Katju",
      area: "350+",
      unit: "Rooms Nearby",
      description: "Peaceful and modern accommodations near SAGE University. Discover the best PGs and hostels on the eastern side of Indore.",
    },
    {
      image: "https://images.unsplash.com/photo-1498243639351-683cf01fe975?auto=format&fit=crop&q=80&w=1000",
      title: "SYMBIOSIS",
      subtitle: "Airport Road / SUAS",
      area: "300+",
      unit: "Rooms Nearby",
      description: "Premium student living near Symbiosis University (SUAS). Safe, secure, and modern amenities tailored for SUAS students.",
    },
    {
      image: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&q=80&w=1000",
      title: "Oriental University",
      subtitle: "Sanwer Road",
      area: "250+",
      unit: "Rooms Nearby",
      description: "Academic-focused housing located near Oriental University campus. Affordable and verified student stays on the Sanwer-Indore corridor.",
    },
  ],
};

// -----------------------------------------------------------------------------
// Museum Config - Used for How It Works
// -----------------------------------------------------------------------------
export interface TimelineEvent {
  year: string;
  event: string;
}

export interface MuseumTabContent {
  title: string;
  description: string;
  highlight: string;
}

export interface MuseumTab {
  id: string;
  name: string;
  icon: string;
  image: string;
  content: MuseumTabContent;
}

export interface MuseumQuote {
  prefix: string;
  text: string;
  attribution: string;
}

export interface MuseumConfig {
  scriptText: string;
  subtitle: string;
  mainTitle: string;
  introText: string;
  timeline: TimelineEvent[];
  tabs: MuseumTab[];
  openingHours: string;
  openingHoursLabel: string;
  ctaButtonText: string;
  yearBadge: string;
  yearBadgeLabel: string;
  quote: MuseumQuote;
  founderPhotoAlt: string;
  founderPhoto: string;
}

export const museumConfig: MuseumConfig = {
  scriptText: "Simple Process",
  subtitle: "HOW IT WORKS",
  mainTitle: "Book Your Room in 3 Easy Steps",
  introText: "We've simplified the student accommodation search process. From browsing to moving in, we're with you every step of the way.",
  timeline: [
    { year: "Step 1", event: "Search & Filter" },
    { year: "Step 2", event: "Book a Viewing" },
    { year: "Step 3", event: "Move In" },
  ],
  tabs: [
    {
      id: "search",
      name: "Search",
      icon: "BookOpen",
      image: "/images/step-search.jpg",
      content: {
        title: "Find Your Perfect Match",
        description: "Use our advanced filters to search by city, university, price, room type, and amenities. Save your favorites and compare options side by side.",
        highlight: "5000+ verified listings",
      },
    },
    {
      id: "view",
      name: "View",
      icon: "History",
      image: "/images/step-viewing.jpg",
      content: {
        title: "Virtual & In-Person Viewings",
        description: "Schedule a viewing at your convenience. Can't visit in person? Take a virtual 360° tour of your potential new home from anywhere in Indore.",
        highlight: "Free viewings, no obligation",
      },
    },
    {
      id: "book",
      name: "Book",
      icon: "Award",
      image: "/images/step-book.jpg",
      content: {
        title: "Secure Your Room",
        description: "Complete your booking online with our secure payment system. Sign your agreement digitally and get instant confirmation.",
        highlight: "Secure UPI/Card payments",
      },
    },
  ],
  openingHours: "Mon-Sun: 8AM - 10PM",
  openingHoursLabel: "Support Hours",
  ctaButtonText: "Start Searching",
  yearBadge: "3",
  yearBadgeLabel: "Easy Steps",
  quote: {
    prefix: "Our Promise",
    text: "We believe every student deserves a safe, comfortable, and affordable place to call home during their studies in Indore.",
    attribution: "The Stutel Indore Team",
  },
  founderPhotoAlt: "Happy students in their new accommodation",
  founderPhoto: "/images/students-happy.jpg",
};

// -----------------------------------------------------------------------------
// News Config - Used for Reviews & Stories
// -----------------------------------------------------------------------------
export interface NewsArticle {
  id: number;
  image: string;
  title: string;
  excerpt: string;
  date: string;
  category: string;
  content?: string;
}

export interface Testimonial {
  name: string;
  role: string;
  text: string;
  rating: number;
}

export interface StoryQuote {
  prefix: string;
  text: string;
  attribution: string;
}

export interface StoryTimelineItem {
  value: string;
  label: string;
}

export interface NewsConfig {
  scriptText: string;
  subtitle: string;
  mainTitle: string;
  viewAllText: string;
  readMoreText: string;
  articles: NewsArticle[];
  testimonialsScriptText: string;
  testimonialsSubtitle: string;
  testimonialsMainTitle: string;
  testimonials: Testimonial[];
  storyScriptText: string;
  storySubtitle: string;
  storyTitle: string;
  storyParagraphs: string[];
  storyTimeline: StoryTimelineItem[];
  storyQuote: StoryQuote;
  storyImage: string;
  storyImageCaption: string;
}

export const newsConfig: NewsConfig = {
  scriptText: "Latest Updates",
  subtitle: "STUDENT BLOG",
  mainTitle: "Tips & Resources for Indore Students",
  viewAllText: "View All Articles",
  readMoreText: "Read More",
  articles: [
    {
      id: 1,
      image: "/images/blog-budget.jpg",
      title: "10 Budgeting Tips for Students in Indore",
      excerpt: "Learn how to manage your finances effectively while studying. From mess food to student discounts, save money smartly.",
      date: "March 5, 2024",
      category: "Finance",
      content: `Managing finances as a student in Indore can be challenging, but with a bit of planning, you can live comfortably without breaking the bank. Here are our top 10 tips:

1. **Understand Your Expenses**: Track every rupee for a month to see where your money goes.
2. **Choose Affordable Areas**: Places like Bhawarkua and Rau offer great student-friendly prices.
3. **Use Public Transport**: Indore's iBus and city buses are cost-effective and reliable.
4. **Eat Local**: Mess food and local street food are not only delicious but also easy on the wallet.
5. **Student Discounts**: Always carry your ID card. Many cafes and bookshops in Indore offer student rates.
6. **Buy Second-Hand Books**: Visit Khajuri Bazaar for used textbooks at a fraction of the cost.
7. **Set a Weekly Limit**: Decide on a spending limit for non-essentials and stick to it.
8. **Shared Accommodation**: Sharing a room or apartment significantly reduces your biggest expense.
9. **Cook Occasionally**: Even simple meals like Maggi or poha made at home save money over time.
10. **Plan Your Travel**: Book train or bus tickets well in advance for holidays.`
    },
    {
      id: 2,
      image: "/images/blog-roommate.jpg",
      title: "How to Be a Great Roommate",
      excerpt: "Essential tips for living harmoniously with others in Indore hostels and PGs. Communication, respect, and shared responsibilities.",
      date: "February 28, 2024",
      category: "Lifestyle",
      content: `Living with roommates is a core part of the student experience in Indore. Whether you're in a PG in Vijay Nagar or a hostel near DAVV, these tips will help you stay on good terms:

- **Communication is Key**: If something bothers you, speak up politely before it becomes a major issue.
- **Set Ground Rules early**: Discuss cleaning schedules, guest policies, and noise levels within the first week.
- **Respect Personal Space**: Even in a shared room, everyone needs a moment of privacy.
- **Share the Load**: If you use shared dishes or spaces, clean up immediately.
- **Be Mindful of Noise**: Late-night study sessions or calls should be handled with headphones.
- **Financial Transparency**: Be clear and prompt about splitting bills or common expenses.`
    },
    {
      id: 3,
      image: "/images/blog-study.jpg",
      title: "Creating the Perfect Study Space",
      excerpt: "Transform your room into a productivity haven. Lighting, organization, and minimizing distractions for Indore students.",
      date: "February 20, 2024",
      category: "Study Tips",
      content: `Your room in Indore is more than just a place to sleep—it's your base of operations. Here's how to optimize it for study:

1. **Lighting Matters**: Position your desk near a window for natural light, and get a good desk lamp for night sessions.
2. **Ergonomic Setup**: A comfortable chair and the right desk height prevent fatigue.
3. **Minimize Distractions**: Use noise-canceling headphones if your hostel is loud.
4. **Organize Your Materials**: Keep your notes, books, and stationery within reach but tidy.
5. **Personalize Gently**: A few plants or photos can make the space more inviting without being cluttered.`
    },
    {
      id: 4,
      image: "/images/blog-moving.jpg",
      title: "First-Time Renter's Guide for Indore",
      excerpt: "Everything you need to know before signing your first rental agreement. Rights, responsibilities, and red flags in Indore.",
      date: "February 15, 2024",
      category: "Guide",
      content: `Renting for the first time in Indore can be daunting. Here's your essential checklist:

- **Verification**: Always verify the landlord's identity and the property's status.
- **The Agreement**: Read every word. Ensure it mentions the deposit amount, notice period, and utility responsibilities.
- **Inspection**: Check for plumbing issues, electrical faults, and dampness before moving in. Take photos!
- **Location Check**: Visit the area at different times of the day to check for safety and noise.
- **Proximity**: Ensure it's close to public transport or your college to save commute time.`
    },
  ],
  testimonialsScriptText: "Student Voices",
  testimonialsSubtitle: "TESTIMONIALS",
  testimonialsMainTitle: "What Our Students Say",
  testimonials: [
    {
      name: "Arjun Mehta",
      role: "IIT Delhi Student",
      text: "Stutel made my move to Delhi so much less stressful. The virtual tour feature helped me choose the perfect room before I even arrived from Jaipur!",
      rating: 5,
    },
    {
      name: "Sneha Gupta",
      role: "DU Student",
      text: "I found an amazing shared apartment with great roommates through Stutel. The booking process was smooth and the support team was incredibly helpful.",
      rating: 5,
    },
    {
      name: "Rahul Verma",
      role: "IIT Bombay Student",
      text: "As a student from a small town, finding accommodation in Mumbai was daunting. Stutel's verified listings gave me peace of mind. Highly recommend!",
      rating: 5,
    },
  ],
  storyScriptText: "Our Journey",
  storySubtitle: "ABOUT US",
  storyTitle: "Helping Indore Students Find Home Since 2024",
  storyParagraphs: [
    "Stutel Indore was founded with a simple mission: to make student accommodation accessible, affordable, and stress-free for students across Indore. We understand the challenges students face when moving to a new city for their studies.",
    "What started as a small platform connecting students with local landlords has grown into a nationwide network of verified properties, trusted by thousands of students and universities across Vijay Nagar, Bhawarkua, Palasia, and MR 10, and more.",
  ],
  storyTimeline: [
    { value: "5000+", label: "Rooms Listed" },
    { value: "15+", label: "Cities Covered" },
    { value: "98%", label: "Happy Students" },
    { value: "24/7", label: "Support" },
  ],
  storyQuote: {
    prefix: "Our Mission",
    text: "Every Indore student deserves a place they can call home. We're here to make that happen.",
    attribution: "Stutel Indore Founders",
  },
  storyImage: "/images/team-photo.jpg",
  storyImageCaption: "The Stutel Indore team at our headquarters",
};

// -----------------------------------------------------------------------------
// Contact Form Config
// -----------------------------------------------------------------------------
export interface ContactInfoItem {
  icon: string;
  label: string;
  value: string;
  subtext: string;
}

export interface ContactFormFields {
  nameLabel: string;
  namePlaceholder: string;
  emailLabel: string;
  emailPlaceholder: string;
  phoneLabel: string;
  phonePlaceholder: string;
  visitDateLabel: string;
  visitorsLabel: string;
  visitorsOptions: string[];
  messageLabel: string;
  messagePlaceholder: string;
  submitText: string;
  submittingText: string;
  successMessage: string;
  errorMessage: string;
}

export interface ContactFormConfig {
  scriptText: string;
  subtitle: string;
  mainTitle: string;
  introText: string;
  contactInfoTitle: string;
  contactInfo: ContactInfoItem[];
  form: ContactFormFields;
  privacyNotice: string;
  formEndpoint: string;
}

export const contactFormConfig: ContactFormConfig = {
  scriptText: "Get In Touch",
  subtitle: "CONTACT US",
  mainTitle: "Book a Viewing Today",
  introText: "Ready to find your perfect student home? Fill out the form below and our team will arrange a viewing at your convenience.",
  contactInfoTitle: "Contact Information",
  contactInfo: [
    { icon: "MapPin", label: "Visit Us", value: "Bhawarkua Square, AB Road, Indore, MP 452001", subtext: "Open Mon-Sat, 9AM-8PM" },
    { icon: "Phone", label: "Call Us", value: "+91 1800-123-4567", subtext: "Toll-free Student Support" },
    { icon: "Mail", label: "Email Us", value: "hello@Stutel.in", subtext: "We reply within 24 hours" },
    { icon: "Clock", label: "Office Hours", value: "Mon-Sun: 8AM - 10PM", subtext: "Support always available" },
  ],
  form: {
    nameLabel: "Full Name",
    namePlaceholder: "Enter your full name",
    emailLabel: "Email Address",
    emailPlaceholder: "your@email.com",
    phoneLabel: "Phone Number",
    phonePlaceholder: "+91 98765 43210",
    visitDateLabel: "Preferred Viewing Date",
    visitorsLabel: "Room Type Interest",
    visitorsOptions: ["Single Room", "Shared Room", "Hostel", "Studio Apartment", "Not Sure Yet"],
    messageLabel: "Additional Requirements",
    messagePlaceholder: "Tell us about any specific needs or questions...",
    submitText: "Book Viewing",
    submittingText: "Sending...",
    successMessage: "Thank you! We'll contact you within 24 hours to confirm your viewing.",
    errorMessage: "Something went wrong. Please try again or call us directly.",
  },
  privacyNotice: "By submitting this form, you agree to our privacy policy. We never share your information with third parties.",
  formEndpoint: "/api/contact",
};

// -----------------------------------------------------------------------------
// Footer Config
// -----------------------------------------------------------------------------
export interface SocialLink {
  icon: string;
  label: string;
  href: string;
}

export interface FooterLink {
  name: string;
  href: string;
}

export interface FooterLinkGroup {
  title: string;
  links: FooterLink[];
}

export interface FooterContactItem {
  icon: string;
  text: string;
}

export interface FooterConfig {
  brandName: string;
  tagline: string;
  description: string;
  socialLinks: SocialLink[];
  linkGroups: FooterLinkGroup[];
  contactItems: FooterContactItem[];
  newsletterLabel: string;
  newsletterPlaceholder: string;
  newsletterButtonText: string;
  newsletterSuccessText: string;
  newsletterErrorText: string;
  newsletterEndpoint: string;
  copyrightText: string;
  legalLinks: string[];
  icpText: string;
  backToTopText: string;
  ageVerificationText: string;
}

export const footerConfig: FooterConfig = {
  brandName: "Stutel",
  tagline: "Indore",
  description: "Helping Indore students find their perfect home away from home. Verified listings, easy booking, and 24/7 support across major university cities.",
  socialLinks: [
    { icon: "Instagram", label: "Instagram", href: "https://instagram.com/Stutel.in" },
    { icon: "Facebook", label: "Facebook", href: "https://facebook.com/Stutel.in" },
    { icon: "Twitter", label: "Twitter", href: "https://twitter.com/Stutel_in" },
    { icon: "Youtube", label: "YouTube", href: "https://youtube.com/Stutelindia" },
  ],
  linkGroups: [
    {
      title: "Quick Links",
      links: [
        { name: "Home", href: "#home" },
        { name: "Browse Properties", href: "#properties" },
        { name: "Cities", href: "#cities" },
        { name: "How It Works", href: "#museum" },
      ],
    },
    {
      title: "Support",
      links: [
        { name: "FAQs", href: "#faq" },
        { name: "Student Guide", href: "#guide" },
        { name: "For Landlords", href: "#landlords" },
        { name: "Contact Us", href: "#contact" },
      ],
    },
  ],
  contactItems: [
    { icon: "MapPin", text: "Bhawarkua Square, Indore, MP 452001" },
    { icon: "Phone", text: "+91 1800-123-4567" },
    { icon: "Mail", text: "hello@Stutel.in" },
  ],
  newsletterLabel: "Subscribe to our newsletter for student tips and exclusive deals",
  newsletterPlaceholder: "Enter your email",
  newsletterButtonText: "Subscribe",
  newsletterSuccessText: "Thanks for subscribing! Check your inbox for a welcome email.",
  newsletterErrorText: "Oops! Something went wrong. Please try again.",
  newsletterEndpoint: "https://formspree.io/f/YOUR_NEWSLETTER_ID",
  copyrightText: "© 2024 Stutel Indore. All rights reserved.",
  legalLinks: ["Privacy Policy", "Terms of Service", "Cookie Policy"],
  icpText: "",
  backToTopText: "Back to Top",
  ageVerificationText: "",
};

// -----------------------------------------------------------------------------
// Scroll To Top Config
// -----------------------------------------------------------------------------
export interface ScrollToTopConfig {
  ariaLabel: string;
}

export const scrollToTopConfig: ScrollToTopConfig = {
  ariaLabel: "Back to top",
};
