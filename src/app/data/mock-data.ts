import { Provider, Service, TimeSlot, Appointment, User } from '../models/appointment.model';

export const MOCK_USERS: User[] = [
  { id: 'u1', name: 'Alex Morgan', email: 'alex@example.com', phone: '+1 555-0101', role: 'user' },
  { id: 'u2', name: 'Jamie Chen', email: 'jamie@example.com', phone: '+1 555-0102', role: 'user' },
  { id: 'u3', name: 'Taylor Smith', email: 'taylor@example.com', phone: '+1 555-0103', role: 'user' },
  { id: 'admin1', name: 'Dr. Admin', email: 'admin@appointly.com', phone: '+1 555-0000', role: 'admin' },
];

export const MOCK_PROVIDERS: Provider[] = [
  {
    id: 'p1',
    name: 'Dr. Sarah Whitmore',
    specialty: 'General Physician',
    bio: 'Board-certified with 12 years of experience in preventive care and family medicine.',
    avatar: 'SW',
    rating: 4.9,
    reviewCount: 214,
    experience: '12 years'
  },
  {
    id: 'p2',
    name: 'Dr. Marcus Lee',
    specialty: 'Dermatologist',
    bio: 'Specialist in skin health, cosmetic treatments, and advanced dermatology procedures.',
    avatar: 'ML',
    rating: 4.8,
    reviewCount: 187,
    experience: '9 years'
  },
  {
    id: 'p3',
    name: 'Priya Nair',
    specialty: 'Hair & Beauty Stylist',
    bio: 'Award-winning stylist trained in Paris with expertise in color, cuts, and treatments.',
    avatar: 'PN',
    rating: 4.9,
    reviewCount: 342,
    experience: '8 years'
  },
  {
    id: 'p4',
    name: 'James Okafor',
    specialty: 'Massage Therapist',
    bio: 'Certified in Swedish, deep tissue, and sports massage techniques for full-body wellness.',
    avatar: 'JO',
    rating: 4.7,
    reviewCount: 156,
    experience: '6 years'
  },
  {
    id: 'p5',
    name: 'Dr. Elena Russo',
    specialty: 'Nutritionist & Coach',
    bio: 'Holistic approach to nutrition combining clinical science with lifestyle coaching.',
    avatar: 'ER',
    rating: 4.8,
    reviewCount: 98,
    experience: '10 years'
  },
  {
    id: 'p6',
    name: 'Kevin Park',
    specialty: 'Personal Trainer',
    bio: 'Certified strength & conditioning specialist. Expert in weight loss and athletic performance.',
    avatar: 'KP',
    rating: 4.6,
    reviewCount: 203,
    experience: '7 years'
  },
];

export const MOCK_SERVICES: Service[] = [
  {
    id: 's1',
    name: 'General Consultation',
    category: 'Medical',
    duration: 30,
    price: 120,
    description: 'Comprehensive health checkup and consultation with a certified physician.',
    icon: '🩺',
    color: '#dff2f0'
  },
  {
    id: 's2',
    name: 'Skin Analysis & Consultation',
    category: 'Dermatology',
    duration: 45,
    price: 180,
    description: 'In-depth skin assessment with personalized treatment recommendations.',
    icon: '✨',
    color: '#fde8ea'
  },
  {
    id: 's3',
    name: 'Hair Cut & Style',
    category: 'Beauty',
    duration: 60,
    price: 75,
    description: 'Expert cut and styling tailored to your face shape and lifestyle.',
    icon: '✂️',
    color: '#f5e6c4'
  },
  {
    id: 's4',
    name: 'Color Treatment',
    category: 'Beauty',
    duration: 120,
    price: 150,
    description: 'Full color, highlights, or balayage by our award-winning stylist.',
    icon: '🎨',
    color: '#f5e6c4'
  },
  {
    id: 's5',
    name: 'Swedish Massage',
    category: 'Wellness',
    duration: 60,
    price: 95,
    description: 'Relaxing full-body massage to relieve tension and improve circulation.',
    icon: '💆',
    color: '#e4f0e5'
  },
  {
    id: 's6',
    name: 'Deep Tissue Massage',
    category: 'Wellness',
    duration: 90,
    price: 130,
    description: 'Targeted therapy for chronic muscle tension and pain relief.',
    icon: '💪',
    color: '#e4f0e5'
  },
  {
    id: 's7',
    name: 'Nutrition Consultation',
    category: 'Coaching',
    duration: 45,
    price: 90,
    description: 'Personalized dietary plan and wellness goals tailored to your body.',
    icon: '🥗',
    color: '#ede7dc'
  },
  {
    id: 's8',
    name: 'Personal Training Session',
    category: 'Fitness',
    duration: 60,
    price: 80,
    description: 'One-on-one fitness training session with certified personal trainer.',
    icon: '🏋️',
    color: '#ede7dc'
  },
];

function getNextDays(count: number): string[] {
  const days: string[] = [];
  const today = new Date();
  for (let i = 0; i < count; i++) {
    const d = new Date(today);
    d.setDate(today.getDate() + i);
    days.push(d.toISOString().split('T')[0]);
  }
  return days;
}

const days = getNextDays(14);

export const MOCK_SLOTS: TimeSlot[] = [
  // Provider p1 - Dr. Sarah Whitmore
  { id: 'sl1', providerId: 'p1', date: days[0], time: '09:00', durationMinutes: 30, isAvailable: true, serviceIds: ['s1'] },
  { id: 'sl2', providerId: 'p1', date: days[0], time: '09:30', durationMinutes: 30, isAvailable: false, serviceIds: ['s1'] },
  { id: 'sl3', providerId: 'p1', date: days[0], time: '10:00', durationMinutes: 30, isAvailable: true, serviceIds: ['s1'] },
  { id: 'sl4', providerId: 'p1', date: days[0], time: '10:30', durationMinutes: 30, isAvailable: true, serviceIds: ['s1'] },
  { id: 'sl5', providerId: 'p1', date: days[0], time: '11:00', durationMinutes: 30, isAvailable: false, serviceIds: ['s1'] },
  { id: 'sl6', providerId: 'p1', date: days[0], time: '14:00', durationMinutes: 30, isAvailable: true, serviceIds: ['s1'] },
  { id: 'sl7', providerId: 'p1', date: days[0], time: '14:30', durationMinutes: 30, isAvailable: true, serviceIds: ['s1'] },
  { id: 'sl8', providerId: 'p1', date: days[1], time: '09:00', durationMinutes: 30, isAvailable: true, serviceIds: ['s1'] },
  { id: 'sl9', providerId: 'p1', date: days[1], time: '10:00', durationMinutes: 30, isAvailable: true, serviceIds: ['s1'] },
  { id: 'sl10', providerId: 'p1', date: days[1], time: '11:00', durationMinutes: 30, isAvailable: true, serviceIds: ['s1'] },
  { id: 'sl11', providerId: 'p1', date: days[2], time: '09:00', durationMinutes: 30, isAvailable: true, serviceIds: ['s1'] },
  { id: 'sl12', providerId: 'p1', date: days[2], time: '10:00', durationMinutes: 30, isAvailable: true, serviceIds: ['s1'] },
  { id: 'sl13', providerId: 'p1', date: days[3], time: '09:00', durationMinutes: 30, isAvailable: true, serviceIds: ['s1'] },
  { id: 'sl14', providerId: 'p1', date: days[3], time: '13:00', durationMinutes: 30, isAvailable: true, serviceIds: ['s1'] },
  { id: 'sl15', providerId: 'p1', date: days[4], time: '09:00', durationMinutes: 30, isAvailable: true, serviceIds: ['s1'] },
  { id: 'sl16', providerId: 'p1', date: days[5], time: '10:00', durationMinutes: 30, isAvailable: true, serviceIds: ['s1'] },
  { id: 'sl17', providerId: 'p1', date: days[6], time: '09:00', durationMinutes: 30, isAvailable: false, serviceIds: ['s1'] },

  // Provider p2 - Dr. Marcus Lee
  { id: 'sl18', providerId: 'p2', date: days[0], time: '09:00', durationMinutes: 45, isAvailable: true, serviceIds: ['s2'] },
  { id: 'sl19', providerId: 'p2', date: days[0], time: '10:00', durationMinutes: 45, isAvailable: false, serviceIds: ['s2'] },
  { id: 'sl20', providerId: 'p2', date: days[0], time: '11:00', durationMinutes: 45, isAvailable: true, serviceIds: ['s2'] },
  { id: 'sl21', providerId: 'p2', date: days[1], time: '09:00', durationMinutes: 45, isAvailable: true, serviceIds: ['s2'] },
  { id: 'sl22', providerId: 'p2', date: days[1], time: '10:30', durationMinutes: 45, isAvailable: true, serviceIds: ['s2'] },
  { id: 'sl23', providerId: 'p2', date: days[2], time: '09:00', durationMinutes: 45, isAvailable: true, serviceIds: ['s2'] },
  { id: 'sl24', providerId: 'p2', date: days[2], time: '14:00', durationMinutes: 45, isAvailable: true, serviceIds: ['s2'] },
  { id: 'sl25', providerId: 'p2', date: days[3], time: '10:00', durationMinutes: 45, isAvailable: false, serviceIds: ['s2'] },
  { id: 'sl26', providerId: 'p2', date: days[4], time: '09:00', durationMinutes: 45, isAvailable: true, serviceIds: ['s2'] },
  { id: 'sl27', providerId: 'p2', date: days[5], time: '11:00', durationMinutes: 45, isAvailable: true, serviceIds: ['s2'] },

  // Provider p3 - Priya Nair
  { id: 'sl28', providerId: 'p3', date: days[0], time: '10:00', durationMinutes: 60, isAvailable: true, serviceIds: ['s3', 's4'] },
  { id: 'sl29', providerId: 'p3', date: days[0], time: '11:00', durationMinutes: 60, isAvailable: false, serviceIds: ['s3'] },
  { id: 'sl30', providerId: 'p3', date: days[0], time: '13:00', durationMinutes: 120, isAvailable: true, serviceIds: ['s4'] },
  { id: 'sl31', providerId: 'p3', date: days[0], time: '15:00', durationMinutes: 60, isAvailable: true, serviceIds: ['s3'] },
  { id: 'sl32', providerId: 'p3', date: days[1], time: '09:00', durationMinutes: 60, isAvailable: true, serviceIds: ['s3', 's4'] },
  { id: 'sl33', providerId: 'p3', date: days[1], time: '11:00', durationMinutes: 120, isAvailable: true, serviceIds: ['s4'] },
  { id: 'sl34', providerId: 'p3', date: days[2], time: '10:00', durationMinutes: 60, isAvailable: false, serviceIds: ['s3'] },
  { id: 'sl35', providerId: 'p3', date: days[2], time: '14:00', durationMinutes: 60, isAvailable: true, serviceIds: ['s3'] },
  { id: 'sl36', providerId: 'p3', date: days[3], time: '10:00', durationMinutes: 60, isAvailable: true, serviceIds: ['s3', 's4'] },
  { id: 'sl37', providerId: 'p3', date: days[4], time: '09:00', durationMinutes: 120, isAvailable: true, serviceIds: ['s4'] },

  // Provider p4 - James Okafor
  { id: 'sl38', providerId: 'p4', date: days[0], time: '09:00', durationMinutes: 60, isAvailable: true, serviceIds: ['s5'] },
  { id: 'sl39', providerId: 'p4', date: days[0], time: '10:00', durationMinutes: 90, isAvailable: false, serviceIds: ['s6'] },
  { id: 'sl40', providerId: 'p4', date: days[0], time: '11:30', durationMinutes: 60, isAvailable: true, serviceIds: ['s5'] },
  { id: 'sl41', providerId: 'p4', date: days[0], time: '14:00', durationMinutes: 90, isAvailable: true, serviceIds: ['s6'] },
  { id: 'sl42', providerId: 'p4', date: days[1], time: '09:00', durationMinutes: 60, isAvailable: true, serviceIds: ['s5'] },
  { id: 'sl43', providerId: 'p4', date: days[1], time: '10:30', durationMinutes: 90, isAvailable: true, serviceIds: ['s6'] },
  { id: 'sl44', providerId: 'p4', date: days[2], time: '09:00', durationMinutes: 60, isAvailable: true, serviceIds: ['s5', 's6'] },
  { id: 'sl45', providerId: 'p4', date: days[3], time: '13:00', durationMinutes: 60, isAvailable: false, serviceIds: ['s5'] },
  { id: 'sl46', providerId: 'p4', date: days[4], time: '10:00', durationMinutes: 90, isAvailable: true, serviceIds: ['s6'] },
  { id: 'sl47', providerId: 'p4', date: days[5], time: '09:00', durationMinutes: 60, isAvailable: true, serviceIds: ['s5'] },

  // Provider p5 - Dr. Elena Russo
  { id: 'sl48', providerId: 'p5', date: days[0], time: '09:00', durationMinutes: 45, isAvailable: true, serviceIds: ['s7'] },
  { id: 'sl49', providerId: 'p5', date: days[0], time: '10:00', durationMinutes: 45, isAvailable: false, serviceIds: ['s7'] },
  { id: 'sl50', providerId: 'p5', date: days[0], time: '11:00', durationMinutes: 45, isAvailable: true, serviceIds: ['s7'] },
  { id: 'sl51', providerId: 'p5', date: days[1], time: '09:00', durationMinutes: 45, isAvailable: true, serviceIds: ['s7'] },
  { id: 'sl52', providerId: 'p5', date: days[2], time: '10:00', durationMinutes: 45, isAvailable: true, serviceIds: ['s7'] },
  { id: 'sl53', providerId: 'p5', date: days[3], time: '09:00', durationMinutes: 45, isAvailable: true, serviceIds: ['s7'] },
  { id: 'sl54', providerId: 'p5', date: days[4], time: '11:00', durationMinutes: 45, isAvailable: false, serviceIds: ['s7'] },
  { id: 'sl55', providerId: 'p5', date: days[5], time: '09:00', durationMinutes: 45, isAvailable: true, serviceIds: ['s7'] },

  // Provider p6 - Kevin Park
  { id: 'sl56', providerId: 'p6', date: days[0], time: '07:00', durationMinutes: 60, isAvailable: true, serviceIds: ['s8'] },
  { id: 'sl57', providerId: 'p6', date: days[0], time: '08:00', durationMinutes: 60, isAvailable: false, serviceIds: ['s8'] },
  { id: 'sl58', providerId: 'p6', date: days[0], time: '09:00', durationMinutes: 60, isAvailable: true, serviceIds: ['s8'] },
  { id: 'sl59', providerId: 'p6', date: days[0], time: '17:00', durationMinutes: 60, isAvailable: true, serviceIds: ['s8'] },
  { id: 'sl60', providerId: 'p6', date: days[0], time: '18:00', durationMinutes: 60, isAvailable: false, serviceIds: ['s8'] },
  { id: 'sl61', providerId: 'p6', date: days[1], time: '07:00', durationMinutes: 60, isAvailable: true, serviceIds: ['s8'] },
  { id: 'sl62', providerId: 'p6', date: days[1], time: '08:00', durationMinutes: 60, isAvailable: true, serviceIds: ['s8'] },
  { id: 'sl63', providerId: 'p6', date: days[2], time: '07:00', durationMinutes: 60, isAvailable: false, serviceIds: ['s8'] },
  { id: 'sl64', providerId: 'p6', date: days[2], time: '17:00', durationMinutes: 60, isAvailable: true, serviceIds: ['s8'] },
  { id: 'sl65', providerId: 'p6', date: days[3], time: '08:00', durationMinutes: 60, isAvailable: true, serviceIds: ['s8'] },
  { id: 'sl66', providerId: 'p6', date: days[4], time: '07:00', durationMinutes: 60, isAvailable: true, serviceIds: ['s8'] },
  { id: 'sl67', providerId: 'p6', date: days[5], time: '17:00', durationMinutes: 60, isAvailable: true, serviceIds: ['s8'] },
];

const pastDays = (() => {
  const d: string[] = [];
  const today = new Date();
  for (let i = 7; i >= 1; i--) {
    const pd = new Date(today);
    pd.setDate(today.getDate() - i);
    d.push(pd.toISOString().split('T')[0]);
  }
  return d;
})();

export const MOCK_APPOINTMENTS: Appointment[] = [
  {
    id: 'a1',
    userId: 'u1',
    userName: 'Alex Morgan',
    userEmail: 'alex@example.com',
    userPhone: '+1 555-0101',
    providerId: 'p1',
    serviceId: 's1',
    slotId: 'sl2',
    date: days[0],
    time: '09:30',
    durationMinutes: 30,
    status: 'confirmed',
    notes: 'Annual checkup',
    price: 120,
    createdAt: new Date(Date.now() - 86400000).toISOString()
  },
  {
    id: 'a2',
    userId: 'u2',
    userName: 'Jamie Chen',
    userEmail: 'jamie@example.com',
    userPhone: '+1 555-0102',
    providerId: 'p3',
    serviceId: 's3',
    slotId: 'sl29',
    date: days[0],
    time: '11:00',
    durationMinutes: 60,
    status: 'confirmed',
    notes: 'Trim + blowout',
    price: 75,
    createdAt: new Date(Date.now() - 172800000).toISOString()
  },
  {
    id: 'a3',
    userId: 'u3',
    userName: 'Taylor Smith',
    userEmail: 'taylor@example.com',
    userPhone: '+1 555-0103',
    providerId: 'p4',
    serviceId: 's6',
    slotId: 'sl39',
    date: days[0],
    time: '10:00',
    durationMinutes: 90,
    status: 'pending',
    notes: 'Lower back pain',
    price: 130,
    createdAt: new Date(Date.now() - 43200000).toISOString()
  },
  {
    id: 'a4',
    userId: 'u1',
    userName: 'Alex Morgan',
    userEmail: 'alex@example.com',
    userPhone: '+1 555-0101',
    providerId: 'p5',
    serviceId: 's7',
    slotId: 'sl49',
    date: days[0],
    time: '10:00',
    durationMinutes: 45,
    status: 'confirmed',
    notes: 'Weight management plan',
    price: 90,
    createdAt: new Date(Date.now() - 259200000).toISOString()
  },
  {
    id: 'a5',
    userId: 'u2',
    userName: 'Jamie Chen',
    userEmail: 'jamie@example.com',
    userPhone: '+1 555-0102',
    providerId: 'p2',
    serviceId: 's2',
    slotId: 'sl19',
    date: days[0],
    time: '10:00',
    durationMinutes: 45,
    status: 'confirmed',
    notes: 'Acne treatment follow-up',
    price: 180,
    createdAt: new Date(Date.now() - 345600000).toISOString()
  },
  {
    id: 'a6',
    userId: 'u3',
    userName: 'Taylor Smith',
    userEmail: 'taylor@example.com',
    userPhone: '+1 555-0103',
    providerId: 'p6',
    serviceId: 's8',
    slotId: 'sl57',
    date: days[0],
    time: '08:00',
    durationMinutes: 60,
    status: 'confirmed',
    notes: 'Core strength training',
    price: 80,
    createdAt: new Date(Date.now() - 432000000).toISOString()
  },
  {
    id: 'a7',
    userId: 'u1',
    userName: 'Alex Morgan',
    userEmail: 'alex@example.com',
    userPhone: '+1 555-0101',
    providerId: 'p3',
    serviceId: 's4',
    slotId: 'sl34',
    date: pastDays[5],
    time: '10:00',
    durationMinutes: 120,
    status: 'completed',
    notes: 'Balayage treatment',
    price: 150,
    createdAt: new Date(Date.now() - 604800000).toISOString()
  },
  {
    id: 'a8',
    userId: 'u2',
    userName: 'Jamie Chen',
    userEmail: 'jamie@example.com',
    userPhone: '+1 555-0102',
    providerId: 'p1',
    serviceId: 's1',
    slotId: 'sl5',
    date: pastDays[3],
    time: '11:00',
    durationMinutes: 30,
    status: 'completed',
    notes: 'Flu symptoms',
    price: 120,
    createdAt: new Date(Date.now() - 518400000).toISOString()
  },
  {
    id: 'a9',
    userId: 'u3',
    userName: 'Taylor Smith',
    userEmail: 'taylor@example.com',
    userPhone: '+1 555-0103',
    providerId: 'p4',
    serviceId: 's5',
    slotId: 'sl44',
    date: pastDays[2],
    time: '09:00',
    durationMinutes: 60,
    status: 'cancelled',
    notes: 'Rescheduled - travel',
    price: 95,
    createdAt: new Date(Date.now() - 432000000).toISOString()
  },
  {
    id: 'a10',
    userId: 'u1',
    userName: 'Alex Morgan',
    userEmail: 'alex@example.com',
    userPhone: '+1 555-0101',
    providerId: 'p6',
    serviceId: 's8',
    slotId: 'sl63',
    date: days[2],
    time: '07:00',
    durationMinutes: 60,
    status: 'confirmed',
    notes: 'HIIT session',
    price: 80,
    createdAt: new Date(Date.now() - 21600000).toISOString()
  },
  {
    id: 'a11',
    userId: 'u2',
    userName: 'Jamie Chen',
    userEmail: 'jamie@example.com',
    userPhone: '+1 555-0102',
    providerId: 'p5',
    serviceId: 's7',
    slotId: 'sl51',
    date: days[1],
    time: '09:00',
    durationMinutes: 45,
    status: 'pending',
    notes: '',
    price: 90,
    createdAt: new Date(Date.now() - 7200000).toISOString()
  },
];
