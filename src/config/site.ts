// ============================================================================
// PARUL FITNESS CENTRE — CENTRAL CONTENT & IMAGE CONFIGURATION
// ============================================================================
// Edit this single file to update business details, phone/WhatsApp numbers,
// address, opening hours, image URLs, trainers, plans, timetable, and reviews.
// Look for "// EDIT IN site.ts" comments on placeholder values.
// ============================================================================

export type BillingCycle = 'monthly' | 'quarterly' | 'halfYearly' | 'yearly';

export interface OpeningSession {
  open: string;  // 24h "HH:MM" for live Open/Closed calculation
  close: string; // 24h "HH:MM"
}

export interface OpeningHour {
  day: string;
  dayIndex: number; // 0 = Sunday ... 6 = Saturday
  sessions: OpeningSession[];
  display: string;
  isClosed?: boolean;
}

export interface ProgramItem {
  id: string;
  title: string;
  category: string;
  duration: string;
  intensity: string;
  summary: string;
  whoItIsFor: string;
  benefits: string[];
  medicalNote?: string;
  image: string;
  imageAlt: string;
}

export interface TrainerItem {
  id: string;
  name: string;
  role: string;
  specialization: string;
  experience: string;
  bio: string;
  image: string;
  imageAlt: string;
  isPlaceholderPhoto?: boolean;
}

export interface MembershipPlan {
  id: string;
  name: string;
  subtitle: string;
  isPopular?: boolean;
  pricing: Record<BillingCycle, string>;
  perMonthNote: Record<BillingCycle, string>;
  features: string[];
}

export interface TimetableSlot {
  id: string;
  day: 'Monday' | 'Tuesday' | 'Wednesday' | 'Thursday' | 'Friday' | 'Saturday';
  sessionPeriod: 'Morning' | 'Evening';
  time: string;
  className: string;
  classType: 'Strength' | 'Yoga & Mobility' | 'Zumba & Cardio' | 'Functional';
  trainer: string;
  level: string;
}

export interface TestimonialItem {
  id: string;
  name: string;
  rating: number;
  program: string;
  text: string;
  dateLabel: string;
  isPlaceholder?: boolean;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'Studio' | 'Classes' | 'Equipment' | 'Events';
  image: string;
  alt: string;
  caption: string;
}

export interface WellnessArticle {
  id: string;
  title: string;
  category: string;
  readTime: string;
  excerpt: string;
  image: string;
  imageAlt: string;
  paragraphs: string[];
  disclaimer?: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface TransformationStory {
  id: string;
  memberName: string;
  ageGroup: string;
  duration: string;
  focus: string;
  story: string;
  outcomeNote: string;
}

// Central image map — swap paths here with real studio photography anytime.
export const studioImages = {
  heroStudio: '/src/assets/images/hero_luxury_studio_1797260346030.jpg',
  aboutCoaching: '/src/assets/images/about_wellness_space_1797260344073.jpg',
  yogaStudio: '/src/assets/images/program_yoga_studio_1797260346220.jpg',
  strengthZone: '/src/assets/images/program_strength_zone_1797260346578.jpg',
  leadTrainer: '/src/assets/images/trainer_portrait_lead_1797260344617.jpg',
  groupFitness: '/src/assets/images/transformation_studio_1797260346874.jpg',
} as const;

export const siteConfig = {
  brand: {
    name: 'Parul Fitness Centre',
    shortName: 'Parul Fitness',
    tagline: 'Your space. Your strength.',
    subTagline: 'A private, 100% women-only fitness & wellness club in Agra.',
    founderName: 'Parul', // EDIT IN site.ts
    founderNote:
      'We built Parul Fitness Centre so women across Agra could walk into a calm, sunlit room without hesitation—free from crowded co-ed floors, unwanted stares, or intimidating routines. Whether you are lifting a dumbbell for the first time or rebuilding stamina after motherhood, this space belongs entirely to you.', // EDIT IN site.ts
    story:
      'Designed thoughtfully for women of every age and fitness starting point, Parul Fitness Centre blends structured strength training, mindful yoga, and high-energy group sessions inside a strictly female-only sanctuary. Every coach, floor attendant, and front-desk host on-site is a woman.',
    mission:
      'To make consistent strength, graceful mobility, and sustainable nutrition an approachable everyday ritual for women in Agra—with clinical hygiene, personal attention, and zero judgement.',
  },

  contact: {
    phoneDisplay: '076685 61442',
    phoneHref: 'tel:+917668561442',
    whatsappNumber: '917668561442',
    email: 'hello@parulfitnesscentre.example', // EDIT IN site.ts
    addressLine1: '2nd Floor, A230, next to Dau Jewellers, Ghatwasan, Kamla Nagar',
    addressLine2: 'Agra, Uttar Pradesh 282005',
    city: 'Agra',
    state: 'Uttar Pradesh',
    postalCode: '282005',
    coordinates: {
      lat: 27.2146722,
      lng: 78.0178999,
    },
    googleMapsLink:
      'https://www.google.com/maps/place/Parul+Fitness+Centre/@27.2148092,78.0179125,17z/data=!4m17!1m8!3m7!1s0x39747b3f281b45b1:0xf4772dc699a73650!2sParul+Fitness+Centre!8m2!3d27.2146722!4d78.0178999!10e1!16s%2Fg%2F11r27vbxmp!3m7!1s0x39747b3f281b45b1:0xf4772dc699a73650!8m2!3d27.2146722!4d78.0178999!9m1!1b1!16s%2Fg%2F11r27vbxmp?entry=ttu',
    googleReviewReadLink:
      'https://www.google.com/maps/place/Parul+Fitness+Centre/@27.2148092,78.0179125,17z/data=!4m17!1m8!3m7!1s0x39747b3f281b45b1:0xf4772dc699a73650!2sParul+Fitness+Centre!8m2!3d27.2146722!4d78.0178999!10e1!16s%2Fg%2F11r27vbxmp!3m7!1s0x39747b3f281b45b1:0xf4772dc699a73650!8m2!3d27.2146722!4d78.0178999!9m1!1b1!16s%2Fg%2F11r27vbxmp?entry=ttu',
    googleReviewWriteLink:
      'https://www.google.com/maps/place/Parul+Fitness+Centre/@27.2148092,78.0179125,17z/data=!4m17!1m8!3m7!1s0x39747b3f281b45b1:0xf4772dc699a73650!2sParul+Fitness+Centre!8m2!3d27.2146722!4d78.0178999!10e1!16s%2Fg%2F11r27vbxmp!3m7!1s0x39747b3f281b45b1:0xf4772dc699a73650!8m2!3d27.2146722!4d78.0178999!9m1!1b1!16s%2Fg%2F11r27vbxmp?entry=ttu',
    social: {
      instagram: 'https://instagram.com', // EDIT IN site.ts
      facebook: 'https://facebook.com', // EDIT IN site.ts
      youtube: 'https://youtube.com', // EDIT IN site.ts
    },
  },

  // Studio opening hours (used for live Open/Closed status badge in IST)
  openingHours: [
    {
      day: 'Monday',
      dayIndex: 1,
      sessions: [
        { open: '06:00', close: '11:30' },
        { open: '16:00', close: '20:00' },
      ],
      display: '6:00 – 11:30 AM · 4:00 – 8:00 PM',
    },
    {
      day: 'Tuesday',
      dayIndex: 2,
      sessions: [
        { open: '06:00', close: '11:30' },
        { open: '16:00', close: '20:00' },
      ],
      display: '6:00 – 11:30 AM · 4:00 – 8:00 PM',
    },
    {
      day: 'Wednesday',
      dayIndex: 3,
      sessions: [
        { open: '06:00', close: '11:30' },
        { open: '16:00', close: '20:00' },
      ],
      display: '6:00 – 11:30 AM · 4:00 – 8:00 PM',
    },
    {
      day: 'Thursday',
      dayIndex: 4,
      sessions: [
        { open: '06:00', close: '11:30' },
        { open: '16:00', close: '20:00' },
      ],
      display: '6:00 – 11:30 AM · 4:00 – 8:00 PM',
    },
    {
      day: 'Friday',
      dayIndex: 5,
      sessions: [
        { open: '06:00', close: '11:30' },
        { open: '16:00', close: '20:00' },
      ],
      display: '6:00 – 11:30 AM · 4:00 – 8:00 PM',
    },
    {
      day: 'Saturday',
      dayIndex: 6,
      sessions: [
        { open: '06:00', close: '11:30' },
        { open: '16:00', close: '20:00' },
      ],
      display: '6:00 – 11:30 AM · 4:00 – 8:00 PM',
    },
    {
      day: 'Sunday',
      dayIndex: 0,
      sessions: [{ open: '07:00', close: '10:00' }],
      display: '7:00 – 10:00 AM',
    },
  ] as OpeningHour[],

  // EDIT IN site.ts: Replace counters with your verified club numbers
  stats: [
    { label: 'Women Coached', value: 500, suffix: '+', note: 'Across Agra batches' },
    { label: 'Female Coaches', value: 6, suffix: '', note: '100% certified women' },
    { label: 'Weekly Group Batches', value: 30, suffix: '+', note: 'Morning & evening slots' },
    { label: 'Years Serving Agra', value: 5, suffix: '+', note: 'Dedicated women-only club' },
  ],

  trustStrip: [
    '100% Women-Only Club',
    'Certified Female Trainers',
    'Hygienic & CCTV-Free Suites',
  ],

  safeSpacePromises: [
    {
      id: 'women-only',
      title: '100% Women-Only Floor & Staff',
      description:
        'From front-desk hospitality to floor coaches and housekeeping, only women enter the training club during operating hours.',
    },
    {
      id: 'privacy-first',
      title: 'CCTV-Free Private Changing Suites',
      description:
        'Secure changing rooms and locker alcoves are strictly camera-free, thoughtfully designed for complete personal privacy and comfort.',
    },
    {
      id: 'no-judgement',
      title: 'Calm, Judgement-Free Culture',
      description:
        'No loud ego-lifting or awkward stares. Train comfortably at your own pace in modest or athletic activewear.',
    },
    {
      id: 'female-coaches',
      title: 'Attentive Female Coaches',
      description:
        'Guided posture checks, progressive form coaching, and monthly check-ins tailored to women’s physiology and energy cycles.',
    },
    {
      id: 'clinical-hygiene',
      title: 'Sanitised Mats & Fresh Linens',
      description:
        'Equipment handles, cardio consoles, and studio flooring are disinfected between morning and evening batches every day.',
    },
    {
      id: 'flexible-batches',
      title: 'Flexible Morning & Evening Hours',
      description:
        'Early morning slots before family routines, calm mid-morning ladies batches, and energising evening sessions after work or college.',
    },
  ],

  programs: [
    {
      id: 'strength-toning',
      title: 'Strength & Toning',
      category: 'Foundational',
      duration: '45–60 min',
      intensity: 'Beginner to Advanced',
      summary:
        'Progressive dumbbell, kettlebell, and cable resistance training designed to sculpt lean muscle, protect bone density, and boost resting energy.',
      whoItIsFor: 'Women seeking firmer posture, stronger joints, and long-term metabolic health without bulky intimidation.',
      benefits: [
        'Form-first coaching on squats, presses, rows, and core stability',
        'Supports healthy bone mineral density as women age',
        'Gradual weight progression tracked by your floor coach',
      ],
      image: studioImages.strengthZone,
      imageAlt: 'Woman performing kettlebell strength training in a boutique women-only studio',
    },
    {
      id: 'weight-loss',
      title: 'Weight Loss & Fat Burn',
      category: 'Transformation',
      duration: '50 min',
      intensity: 'Moderate to High',
      summary:
        'Structured circuit conditioning paired with sustainable Indian meal guidance so inches drop steadily without crash dieting.',
      whoItIsFor: 'Women restarting fitness or targeting steady fat reduction while preserving lean tone and energy.',
      benefits: [
        'Balanced mix of metabolic circuits and low-impact intervals',
        'Realistic lifestyle and step-count goals tailored to home schedules',
        'Bi-weekly inch and stamina check-ins with female coaches',
      ],
      image: studioImages.aboutCoaching,
      imageAlt: 'Female coach guiding a member through a structured fat burn and strength session',
    },
    {
      id: 'cardio-conditioning',
      title: 'Cardio Conditioning',
      category: 'Stamina',
      duration: '40 min',
      intensity: 'Customisable Pace',
      summary:
        'Dedicated women-only cardio zone featuring cushioned treadmills, ellipticals, spin cycles, and heart-rate intervals.',
      whoItIsFor: 'Beginners building breath stamina, busy professionals unwinding after work, and heart-health focused members.',
      benefits: [
        'Low-impact joint-friendly incline walking and cycling tracks',
        'Improves cardiovascular endurance and daily energy',
        'Guided warm-up and cool-down mobility stretches',
      ],
      image: studioImages.heroStudio,
      imageAlt: 'Private women-only gym studio interior with modern training zones',
    },
    {
      id: 'zumba-dance',
      title: 'Zumba & Dance Fitness',
      category: 'Group Energy',
      duration: '50 min',
      intensity: 'Lively & Uplifting',
      summary:
        'Rhythm-driven group cardio combining Bollywood, Latin, and upbeat choreographed routines in a lively, supportive sisterhood.',
      whoItIsFor: 'Women who dislike repetitive machines and love burning calories through music, rhythm, and community.',
      benefits: [
        'Zero dance experience required—easy-to-follow cues',
        'Mood-lifting stress relief in a private, mirror-lined studio',
        'High calorie expenditure with joyful group accountability',
      ],
      image: studioImages.groupFitness,
      imageAlt: 'Smiling Indian women enjoying a group dance fitness session in a sunlit studio',
    },
    {
      id: 'yoga-flexibility',
      title: 'Yoga & Flexibility',
      category: 'Mind & Mobility',
      duration: '55 min',
      intensity: 'Gentle to Moderate',
      summary:
        'Guided Hatha flow, pranayama breathwork, spinal decompression, and deep hip-opening mobility for hormonal calm and recovery.',
      whoItIsFor: 'Desk workers, homemakers with stiffness, and women seeking stress reduction alongside gentle toning.',
      benefits: [
        'Relieves lower-back, neck, and shoulder tension',
        'Breathwork practices that support restful sleep and calm focus',
        'Supportive blocks and bolsters provided for every flexibility level',
      ],
      image: studioImages.yogaStudio,
      imageAlt: 'Women practicing calm guided yoga on deep plum mats in a sunlit room',
    },
    {
      id: 'pre-post-natal',
      title: 'Pre & Post-Natal Friendly Fitness',
      category: 'Specialised Care',
      duration: '40 min',
      intensity: 'Low Impact & Controlled',
      summary:
        'Gentle pelvic-floor awareness, breath-led core reconnection, and posture restoration tailored for expectant and new mothers.',
      whoItIsFor: 'Expectant mothers (with medical clearance) and postpartum mothers rebuilding core stability safely.',
      benefits: [
        'Diastasis-recti aware core and pelvic-floor breathing drills',
        'Eases upper-back strain from nursing and carrying',
        'Calm, unhurried pace with attentive female coaching',
      ],
      medicalNote:
        'Doctor clearance required: Please consult your obstetrician or physician before starting pre-natal or postpartum exercise.',
      image: studioImages.yogaStudio,
      imageAlt: 'Gentle supportive mat mobility class in a serene women-only studio',
    },
    {
      id: 'functional-training',
      title: 'Functional Training',
      category: 'Agility & Core',
      duration: '45 min',
      intensity: 'Moderate',
      summary:
        'Real-world movement training using resistance bands, battle ropes, TRX suspension, and balance drills for everyday vitality.',
      whoItIsFor: 'Women wanting agile movement, core balance, and varied workouts that translate directly into daily life.',
      benefits: [
        'Strengthens stabiliser muscles around knees, hips, and shoulders',
        'Engaging multi-station circuits that keep routines fresh',
        'Scalable resistance for every fitness background',
      ],
      image: studioImages.strengthZone,
      imageAlt: 'Functional resistance training equipment and female member in studio',
    },
    {
      id: 'personal-training',
      title: '1-on-1 Personal Training',
      category: 'Bespoke Coaching',
      duration: '60 min',
      intensity: 'Tailored to You',
      summary:
        'Dedicated female coach exclusively focused on your form, schedule, bridal prep, PCOS-friendly programming, or injury recovery.',
      whoItIsFor: 'Members seeking accelerated accountability, bespoke pacing, or total beginner confidence.',
      benefits: [
        'Customised weekly progression plan around your goals',
        'Flexible appointment timing within studio hours',
        'Hands-on form correction and dedicated check-ins',
      ],
      image: studioImages.aboutCoaching,
      imageAlt: 'Dedicated one-on-one female personal trainer guiding dumbbell technique',
    },
    {
      id: 'diet-nutrition',
      title: 'Diet & Nutrition Guidance',
      category: 'Nourishment',
      duration: '30 min Consults',
      intensity: 'Sustainable Lifestyle',
      summary:
        'Practical Indian home-kitchen meal frameworks focusing on balanced protein, fibre, and hydration—never extreme starvation.',
      whoItIsFor: 'Members wanting clarity on portion balance, vegetarian protein options, and festive-season consistency.',
      benefits: [
        'Built around everyday Indian meals (dal, roti, paneer, curd, eggs, sabzi)',
        'Vegetarian and non-vegetarian balanced templates',
        'Supports steady energy alongside studio workouts',
      ],
      medicalNote:
        'General wellness nutrition guidance only; for therapeutic or clinical diet charts, please consult a registered dietitian or physician.',
      image: studioImages.heroStudio,
      imageAlt: 'Warm wellness consultation lounge inside Parul Fitness Centre',
    },
  ] as ProgramItem[],

  facilities: [
    { id: 'cardio', title: 'Dedicated Cardio Zone', detail: 'Treadmills, cross-trainers & spin bikes' },
    { id: 'weights', title: 'Free Weights & Racks', detail: 'Women-ergonomic dumbbells, kettlebells & barbells' },
    { id: 'changing', title: 'Private Changing Suites', detail: 'CCTV-free dressing rooms with full mirrors' },
    { id: 'lockers', title: 'Personal Lockers', detail: 'Secure storage for bags and valuables' },
    { id: 'water', title: 'Chilled RO Hydration', detail: 'Filtered drinking water station on the floor' },
    { id: 'ac', title: 'Climate-Controlled AC', detail: 'Fresh ventilation and comfortable temperature' },
    { id: 'audio', title: 'Curated Studio Audio', detail: 'Acoustic sound system for group classes' },
    { id: 'parking', title: 'Convenient Parking', detail: 'Easy two-wheeler & car access nearby' },
  ],

  // EDIT IN site.ts: Update trainer names, credentials, and bios with your team
  trainers: [
    {
      id: 'coach-parul',
      name: 'Coach Parul',
      role: 'Founder & Head Wellness Coach',
      specialization: 'Strength, Toning & Women’s Lifestyle Coaching',
      experience: '6+ Years Women’s Fitness',
      bio: 'Leads technique-first strength sessions and personal consultations, helping first-time gym-goers feel confident on the training floor.',
      image: studioImages.leadTrainer,
      imageAlt: 'Portrait of female head wellness coach in deep plum athletic wear',
    },
    {
      id: 'coach-ananya',
      name: 'Coach Ananya',
      role: 'Senior Functional & Fat-Loss Coach',
      specialization: 'Circuit Conditioning & Core Stability',
      experience: '5+ Years Functional Coaching',
      bio: 'Designs progressive, knee-friendly conditioning batches and tracks monthly stamina milestones for members.',
      image: studioImages.aboutCoaching,
      imageAlt: 'Female fitness coach guiding dumbbell shoulder press form',
    },
    {
      id: 'coach-meera',
      name: 'Coach Meera',
      role: 'Yoga & Mobility Instructor',
      specialization: 'Hatha Flow, Breathwork & Pre/Post-Natal Gentle Movement',
      experience: '7+ Years Hatha & Mobility',
      bio: 'Creates calm morning and evening mat sessions focused on spinal health, flexibility, and restorative breathing.',
      image: studioImages.yogaStudio,
      imageAlt: 'Female yoga instructor leading serene stretching session',
    },
    {
      id: 'coach-ritika',
      name: 'Coach Ritika',
      role: 'Dance Fitness & Cardio Lead',
      specialization: 'Zumba, Rhythm Cardio & Group Energy',
      experience: '4+ Years Dance & Cardio',
      bio: 'Brings infectious warmth and beginner-friendly choreography to evening dance fitness batches across Agra.',
      image: studioImages.groupFitness,
      imageAlt: 'Female dance fitness instructor leading group cardio class',
    },
  ] as TrainerItem[],

  // EDIT IN site.ts: Update exact INR pricing and included benefits for your studio plans
  plans: [
    {
      id: 'essential-gym',
      name: 'Essential Studio',
      subtitle: 'Gym Floor & Cardio Access',
      pricing: {
        monthly: '₹XXX',
        quarterly: '₹XXX',
        halfYearly: '₹XXX',
        yearly: '₹XXX',
      },
      perMonthNote: {
        monthly: 'Billed monthly · Flexible start',
        quarterly: '3-month commitment · Studio orientation included',
        halfYearly: '6-month commitment · Consistent floor access',
        yearly: '12-month commitment · Best annual value',
      },
      features: [
        'Full access to women-only strength & cardio floor',
        'Initial form orientation & body check-in',
        'Private CCTV-free changing room & locker access',
        'Flexible morning or evening floor hours',
      ],
    },
    {
      id: 'signature-club',
      name: 'Signature Wellness',
      subtitle: 'Floor + Unlimited Group Classes',
      isPopular: true,
      pricing: {
        monthly: '₹XXX',
        quarterly: '₹XXX',
        halfYearly: '₹XXX',
        yearly: '₹XXX',
      },
      perMonthNote: {
        monthly: 'Most chosen · Billed monthly',
        quarterly: 'Most chosen · 3-month plan',
        halfYearly: 'Most chosen · 6-month plan',
        yearly: 'Most chosen · Annual club rate',
      },
      features: [
        'Everything in Essential Studio',
        'Unlimited Yoga, Zumba & Functional group batches',
        'Monthly progress & inch-measurement review',
        'General Indian home-meal nutrition framework',
      ],
    },
    {
      id: 'bespoke-pt',
      name: 'Personal Coaching',
      subtitle: '1-on-1 Dedicated Female Coach',
      pricing: {
        monthly: '₹XXX',
        quarterly: '₹XXX',
        halfYearly: '₹XXX',
        yearly: '₹XXX',
      },
      perMonthNote: {
        monthly: '12 guided 1-on-1 sessions · Custom schedule',
        quarterly: '12-week guided transformation',
        halfYearly: '24-week dedicated coaching',
        yearly: 'Year-round concierge coaching',
      },
      features: [
        'Everything in Signature Wellness',
        'Dedicated 1-on-1 female trainer appointments',
        'Goal-specific routine (strength, bridal, postpartum)',
        'Weekly nutrition & habit accountability check-ins',
      ],
    },
  ] as MembershipPlan[],

  planOffers: [
    {
      title: 'Student Concession',
      detail: 'Special membership privilege available for Agra college and university students with valid ID.',
    },
    {
      title: 'Sister / Friends Duo',
      detail: 'Join together with a sister, mother, or friend to enjoy paired-joining privileges.',
    },
    {
      title: 'Member Referral',
      detail: 'Existing members receive complimentary studio perks whenever a referred friend joins.',
    },
  ],

  joiningFeeNote:
    'One-time registration and onboarding orientation fee applies for new members. Confirm current seasonal offers at the studio desk.',

  // EDIT IN site.ts: Adjust weekly batch schedule
  timetable: [
    { id: 't1', day: 'Monday', sessionPeriod: 'Morning', time: '6:30 AM – 7:20 AM', className: 'Sunrise Strength & Tone', classType: 'Strength', trainer: 'Coach Parul', level: 'All Levels' },
    { id: 't2', day: 'Monday', sessionPeriod: 'Morning', time: '7:45 AM – 8:40 AM', className: 'Calm Hatha Yoga & Mobility', classType: 'Yoga & Mobility', trainer: 'Coach Meera', level: 'Beginner Friendly' },
    { id: 't3', day: 'Monday', sessionPeriod: 'Evening', time: '5:30 PM – 6:20 PM', className: 'Zumba Rhythm Burn', classType: 'Zumba & Cardio', trainer: 'Coach Ritika', level: 'All Levels' },
    { id: 't4', day: 'Monday', sessionPeriod: 'Evening', time: '6:45 PM – 7:35 PM', className: 'Core & Functional Circuit', classType: 'Functional', trainer: 'Coach Ananya', level: 'Moderate' },

    { id: 't5', day: 'Tuesday', sessionPeriod: 'Morning', time: '6:30 AM – 7:20 AM', className: 'Lower Body & Glute Strength', classType: 'Strength', trainer: 'Coach Ananya', level: 'All Levels' },
    { id: 't6', day: 'Tuesday', sessionPeriod: 'Morning', time: '10:00 AM – 10:50 AM', className: 'Ladies Mid-Morning Mobility', classType: 'Yoga & Mobility', trainer: 'Coach Meera', level: 'Gentle' },
    { id: 't7', day: 'Tuesday', sessionPeriod: 'Evening', time: '5:30 PM – 6:20 PM', className: 'Fat-Burn Cardio Intervals', classType: 'Zumba & Cardio', trainer: 'Coach Ritika', level: 'Moderate' },
    { id: 't8', day: 'Tuesday', sessionPeriod: 'Evening', time: '6:45 PM – 7:35 PM', className: 'Upper Body Sculpt', classType: 'Strength', trainer: 'Coach Parul', level: 'All Levels' },

    { id: 't9', day: 'Wednesday', sessionPeriod: 'Morning', time: '6:30 AM – 7:20 AM', className: 'Restorative Spine & Core Yoga', classType: 'Yoga & Mobility', trainer: 'Coach Meera', level: 'All Levels' },
    { id: 't10', day: 'Wednesday', sessionPeriod: 'Morning', time: '8:00 AM – 8:45 AM', className: 'Functional Kettlebell Flow', classType: 'Functional', trainer: 'Coach Ananya', level: 'Beginner Friendly' },
    { id: 't11', day: 'Wednesday', sessionPeriod: 'Evening', time: '5:30 PM – 6:20 PM', className: 'Bollywood Dance Fitness', classType: 'Zumba & Cardio', trainer: 'Coach Ritika', level: 'All Levels' },
    { id: 't12', day: 'Wednesday', sessionPeriod: 'Evening', time: '6:45 PM – 7:35 PM', className: 'Full-Body Progressive Strength', classType: 'Strength', trainer: 'Coach Parul', level: 'All Levels' },

    { id: 't13', day: 'Thursday', sessionPeriod: 'Morning', time: '6:30 AM – 7:20 AM', className: 'Metabolic Functional Circuit', classType: 'Functional', trainer: 'Coach Ananya', level: 'Moderate' },
    { id: 't14', day: 'Thursday', sessionPeriod: 'Morning', time: '10:00 AM – 10:50 AM', className: 'Gentle Stretch & Breathwork', classType: 'Yoga & Mobility', trainer: 'Coach Meera', level: 'Gentle' },
    { id: 't15', day: 'Thursday', sessionPeriod: 'Evening', time: '5:30 PM – 6:20 PM', className: 'Zumba Party Mix', classType: 'Zumba & Cardio', trainer: 'Coach Ritika', level: 'All Levels' },
    { id: 't16', day: 'Thursday', sessionPeriod: 'Evening', time: '6:45 PM – 7:35 PM', className: 'Strength Foundations', classType: 'Strength', trainer: 'Coach Parul', level: 'Beginner Friendly' },

    { id: 't17', day: 'Friday', sessionPeriod: 'Morning', time: '6:30 AM – 7:20 AM', className: 'Total Body Toning', classType: 'Strength', trainer: 'Coach Parul', level: 'All Levels' },
    { id: 't18', day: 'Friday', sessionPeriod: 'Morning', time: '7:45 AM – 8:40 AM', className: 'Pranayama & Flexibility', classType: 'Yoga & Mobility', trainer: 'Coach Meera', level: 'All Levels' },
    { id: 't19', day: 'Friday', sessionPeriod: 'Evening', time: '5:30 PM – 6:20 PM', className: 'Cardio & Core Burn', classType: 'Zumba & Cardio', trainer: 'Coach Ritika', level: 'All Levels' },
    { id: 't20', day: 'Friday', sessionPeriod: 'Evening', time: '6:45 PM – 7:35 PM', className: 'TRX & Band Agility', classType: 'Functional', trainer: 'Coach Ananya', level: 'Moderate' },

    { id: 't21', day: 'Saturday', sessionPeriod: 'Morning', time: '7:00 AM – 7:55 AM', className: 'Weekend Sisterhood Strength', classType: 'Strength', trainer: 'Coach Parul', level: 'All Levels' },
    { id: 't22', day: 'Saturday', sessionPeriod: 'Morning', time: '8:15 AM – 9:10 AM', className: 'Saturday Zumba & Stretch', classType: 'Zumba & Cardio', trainer: 'Coach Ritika', level: 'All Levels' },
    { id: 't23', day: 'Saturday', sessionPeriod: 'Evening', time: '5:00 PM – 5:55 PM', className: 'Deep Recovery Yoga', classType: 'Yoga & Mobility', trainer: 'Coach Meera', level: 'Gentle' },
  ] as TimetableSlot[],

  transformations: {
    consentNote: 'All member progress stories and studio visuals are shared strictly with member consent.',
    comparison: {
      beforeLabel: 'Month 01 · Starting Foundation',
      afterLabel: 'Month 04 · Consistent Strength & Energy',
      beforeImage: studioImages.aboutCoaching,
      afterImage: studioImages.strengthZone,
      beforeAlt: 'Member beginning guided light dumbbell foundation sessions with female coach',
      afterAlt: 'Member confidently performing kettlebell strength training in studio',
      caption: 'Shared with member consent · Individual progress varies with consistency and coaching.',
    },
    stories: [
      {
        id: 'story-1',
        memberName: 'Priya S.',
        ageGroup: '32 yrs · Homemaker',
        duration: '16 Weeks',
        focus: 'Post-pregnancy stamina & core strength',
        story:
          'Walking into a gym felt intimidating until I visited Parul Fitness Centre. Starting with gentle morning mobility and gradual strength training helped my back stiffness disappear.',
        outcomeNote: 'Shared with member consent',
      },
      {
        id: 'story-2',
        memberName: 'Neha G.',
        ageGroup: '26 yrs · Software Engineer',
        duration: '12 Weeks',
        focus: 'Evening stress relief & healthy fat loss',
        story:
          'Having a completely private women-only floor after work changed my consistency. Mixing evening Zumba with two strength sessions a week gave me steady energy.',
        outcomeNote: 'Shared with member consent',
      },
      {
        id: 'story-3',
        memberName: 'Sunita M.',
        ageGroup: '47 yrs · Educator',
        duration: '20 Weeks',
        focus: 'Joint comfort & bone strength',
        story:
          'Our coaches corrected my posture from day one and never rushed me. Climbing stairs and standing through school lectures feels effortless now.',
        outcomeNote: 'Shared with member consent',
      },
    ] as TransformationStory[],
  },

  // --- PASTE REAL GOOGLE REVIEWS HERE (name, rating, text) ---
  // DEV NOTE: Replace these testimonials with your verified Google Reviews in src/config/site.ts ([REVIEWS_GO_HERE]).
  reviewsSummary: {
    averageRating: '4.9 / 5',
    totalReviewsLabel: 'Based on studio member feedback in Agra',
  },
  testimonials: [
    {
      id: 'rev-1',
      name: 'Aditi Sharma',
      rating: 5,
      program: 'Strength & Toning',
      text: 'Such a peaceful, clean, and genuinely supportive women-only studio in Agra. The coaches patiently teach every exercise and check posture calmly.',
      dateLabel: 'Studio Member',
      isPlaceholder: true,
    },
    {
      id: 'rev-2',
      name: 'Roshni Agarwal',
      rating: 5,
      program: 'Zumba & Cardio',
      text: 'I used to skip co-ed gyms because I felt uncomfortable. Here I look forward to my evening Zumba batch every single day.',
      dateLabel: 'Studio Member',
      isPlaceholder: true,
    },
    {
      id: 'rev-3',
      name: 'Kavita Verma',
      rating: 5,
      program: 'Yoga & Flexibility',
      text: 'Spotless changing rooms, zero cameras in private areas, and very respectful female staff. Ideal for women of all ages.',
      dateLabel: 'Studio Member',
      isPlaceholder: true,
    },
    {
      id: 'rev-4',
      name: 'Shruti Jain',
      rating: 5,
      program: 'Personal Training',
      text: 'My coach tailored my workouts around my knee sensitivity and busy wedding prep schedule without crash diets.',
      dateLabel: 'Studio Member',
      isPlaceholder: true,
    },
    {
      id: 'rev-5',
      name: 'Meenakshi Tiwari',
      rating: 5,
      program: 'Morning Ladies Batch',
      text: 'Warm atmosphere, well-maintained weights, and refreshing music. My mother and I attend the 7:45 AM yoga batch together.',
      dateLabel: 'Studio Member',
      isPlaceholder: true,
    },
    {
      id: 'rev-6',
      name: 'Pooja Chauhan',
      rating: 5,
      program: 'Weight Loss & Diet Guidance',
      text: 'Practical Indian food tips paired with regular functional sessions helped me stay consistent for the first time.',
      dateLabel: 'Studio Member',
      isPlaceholder: true,
    },
  ] as TestimonialItem[],

  gallery: [
    {
      id: 'gal-1',
      title: 'Main Training Sanctuary',
      category: 'Studio',
      image: studioImages.heroStudio,
      alt: 'Main women-only training floor with aubergine walls and warm wood flooring',
      caption: 'Evening lighting across the strength racks and open stretching lounge.',
    },
    {
      id: 'gal-2',
      title: 'Guided Form Coaching',
      category: 'Classes',
      image: studioImages.aboutCoaching,
      alt: 'Female trainer coaching overhead dumbbell press in sunlit studio',
      caption: 'Hands-on posture alignment during morning small-group strength.',
    },
    {
      id: 'gal-3',
      title: 'Sunlit Yoga & Mobility Room',
      category: 'Studio',
      image: studioImages.yogaStudio,
      alt: 'Women practicing yoga on plum mats beside sheer linen curtains',
      caption: 'Calm, natural-light floor reserved for yoga, breathwork, and stretching.',
    },
    {
      id: 'gal-4',
      title: 'Kettlebell & Resistance Rack',
      category: 'Equipment',
      image: studioImages.strengthZone,
      alt: 'Brushed brass kettlebells and dumbbell rack in women-only strength zone',
      caption: 'Ergonomic weights and clean grip racks curated for progressive female strength.',
    },
    {
      id: 'gal-5',
      title: 'Evening Dance Fitness Energy',
      category: 'Events',
      image: studioImages.groupFitness,
      alt: 'Group of women smiling during evening dance fitness class',
      caption: 'Community rhythm sessions that turn cardio into the highlight of the evening.',
    },
    {
      id: 'gal-6',
      title: 'Coach Consultation Corner',
      category: 'Equipment',
      image: studioImages.leadTrainer,
      alt: 'Head female fitness coach standing by free-weight rack',
      caption: 'Dedicated onboarding and monthly check-ins with our coaching lead.',
    },
  ] as GalleryItem[],

  articles: [
    {
      id: 'beginner-strength',
      title: 'Starting Strength Training as a Beginner: A Calm 3-Step Guide',
      category: 'Strength Foundations',
      readTime: '3 min read',
      excerpt:
        'Why picking up light dumbbells twice a week builds confidence, protects your knees and back, and helps you feel stronger in daily life.',
      image: studioImages.strengthZone,
      imageAlt: 'Woman training calmly with a kettlebell in a private studio',
      paragraphs: [
        'Many women walk into a fitness studio believing cardio machines are the only safe place to start. While walking and cycling build heart stamina, structured resistance training is what tones muscles, supports healthy posture, and strengthens bones for decades ahead.',
        'Start with two 40-minute sessions a week focusing on five foundational patterns: a bodyweight or goblet squat, an elevated push-up, a dumbbell row, a gentle hip hinge, and a core brace. Learning clean form with light weights matters far more than rushing into exhaustion.',
        'At Parul Fitness Centre, your first orientation session is always guided by a female coach who checks your posture and helps you pick weights that feel challenging yet completely controlled.',
      ],
    },
    {
      id: 'indian-home-diet',
      title: 'Balanced Indian Home Meals Without Giving Up Roti or Dal',
      category: 'Nourishment',
      readTime: '4 min read',
      excerpt:
        'Practical ways to structure protein, fibre, and hydration inside a regular Agra household kitchen—no fancy imported supplements required.',
      image: studioImages.aboutCoaching,
      imageAlt: 'Female coach supporting a studio member during strength training',
      paragraphs: [
        'Sustainable fitness never asks you to cook separate bland food from your family. Start by building every lunch and dinner plate in simple thirds: one portion of fibre-rich sabzi or salad, one meaningful protein source, and steady complex carbs like phulka or brown/hand-pounded rice.',
        'Simple Indian protein upgrades include pairing dal with dahi or buttermilk, adding paneer bhurji or soaked moong chilla at breakfast, roasted chana for evening tea cravings, or boiled eggs and grilled chicken if you eat non-vegetarian meals.',
        'Pair home meals with 2.5 litres of water across the day and mindful portion sizes during family celebrations rather than skipping meals altogether.',
      ],
    },
    {
      id: 'pcos-friendly-movement',
      title: 'PCOS-Friendly Movement: Why Calm Strength Beats Over-Exhaustion',
      category: 'Hormonal Wellness',
      readTime: '4 min read',
      excerpt:
        'Thoughtful exercise pacing—combining steady resistance work, walking, and restorative yoga—can feel far gentler on energy and stress hormones.',
      image: studioImages.yogaStudio,
      imageAlt: 'Women practicing calm restorative yoga stretches on plum mats',
      paragraphs: [
        'Women navigating PCOS or irregular cycles often feel pressured into punishing high-intensity workouts every day. In practice, constant exhaustion can leave you feeling burnt out and sore without improving consistency.',
        'A balanced weekly rhythm—two to three moderate strength sessions, brisk daily walks, and one or two restorative yoga and breathwork classes—supports insulin sensitivity while keeping stress manageable.',
        'Listen to your energy across the month. On lower-energy days, swapping an intense circuit for guided stretching and deep breathing keeps the habit alive kindly.',
      ],
      disclaimer:
        'Medical note: Movement and nutrition habits are supportive wellness practices, not medical treatment. Please consult your gynaecologist or physician for personalised PCOS management.',
    },
    {
      id: 'consistency-ritual',
      title: 'How Busy Women in Agra Protect 45 Minutes for Themselves',
      category: 'Lifestyle',
      readTime: '3 min read',
      excerpt:
        'Small scheduling rituals—packing shoes the night before and pairing up with a studio friend—turn willpower into an effortless weekly habit.',
      image: studioImages.groupFitness,
      imageAlt: 'Smiling Indian women enjoying an uplifting group fitness session',
      paragraphs: [
        'Between family mornings, college lectures, and office deadlines, waiting for a "free week" rarely works. Women who stay consistent treat their 45-minute batch like an important personal appointment.',
        'Lay out your activewear and water bottle the night before, choose a batch timing within 15 minutes of your routine, and let our coaches adjust your session intensity whenever sleep was short.',
      ],
    },
  ] as WellnessArticle[],

  faqs: [
    {
      id: 'faq-women-only',
      question: 'Is Parul Fitness Centre really 100% women-only?',
      answer:
        'Yes, strictly 100% women-only. Both members and on-floor staff—including trainers, front-desk hosts, and studio attendants—are women during all operating hours.',
    },
    {
      id: 'faq-beginners',
      question: 'I have never stepped into a gym before. Can beginners join?',
      answer:
        'Absolutely. Most of our members joined as complete beginners. Every new member starts with a calm, unhurried floor orientation where a female coach teaches posture, breathing, and safe machine/dumbbell basics.',
    },
    {
      id: 'faq-trainers',
      question: 'Are all trainers female?',
      answer:
        'Yes. Every group class instructor and 1-on-1 personal trainer at Parul Fitness Centre is a female fitness professional.',
    },
    {
      id: 'faq-timings',
      question: 'What are the studio timings?',
      answer:
        'Monday through Saturday, we are open in two convenient daily shifts: Morning (6:00 AM – 11:30 AM) and Evening (4:00 PM – 8:00 PM). On Sundays, we are open from 7:00 AM – 10:00 AM.',
    },
    {
      id: 'faq-trial',
      question: 'How does the Free Trial session work?',
      answer:
        'Submit your preferred timing and fitness goal using the Free Trial form on this page (or message us on WhatsApp). You will visit the studio for a guided tour, brief wellness conversation, and a complimentary trial workout.',
    },
    {
      id: 'faq-plans',
      question: 'What membership plans and payment methods are accepted?',
      answer:
        'We offer Monthly, Quarterly, Half-Yearly, and Yearly plans across Essential Studio, Signature Wellness (with group classes), and 1-on-1 Personal Coaching. UPI, cards, and studio desk payments are supported.',
    },
    {
      id: 'faq-bring',
      question: 'What should I wear and bring to my first session?',
      answer:
        'Wear any comfortable, breathable activewear or modest track outfit you can move freely in, clean indoor training shoes, and carry a small hand towel. Filtered chilled RO water is available on the floor.',
    },
    {
      id: 'faq-prenatal',
      question: 'Is pre-natal or post-natal fitness safe here?',
      answer:
        'We offer gentle, low-impact pre/post-natal friendly mobility and core-reconnection guidance. For your safety, we always require written or verbal clearance from your obstetrician or doctor before beginning.',
    },
    {
      id: 'faq-freeze',
      question: 'What is the membership freeze or refund policy?',
      answer:
        'Longer-duration memberships (Quarterly, Half-Yearly, and Yearly) include freeze options for travel or medical rest as per studio terms. Full refund and freeze policies are shared transparently at registration and in our Terms modal.',
    },
  ] as FaqItem[],
};
