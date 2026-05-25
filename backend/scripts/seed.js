require('dotenv').config();
const bcrypt = require('bcryptjs');
const { connectDB } = require('../config/db');

// Import models
const User = require('../models/User');
const Content = require('../models/Content');
const Testimonial = require('../models/Testimonial');
const Appointment = require('../models/Appointment');
const Inquiry = require('../models/Inquiry');

const seedData = async () => {
  console.log('Starting database seeding...');
  await connectDB();

  try {
    // 1. Seed Admin User
    const adminEmail = process.env.ADMIN_EMAIL || 'admin@jjdental.com';
    const adminPass = process.env.ADMIN_PASSWORD || 'admin123';

    // Delete existing admins to avoid duplicates
    const existingAdmin = await User.findOne({ email: adminEmail });
    if (!existingAdmin) {
      const salt = await bcrypt.genSalt(10);
      const hashedPassword = await bcrypt.hash(adminPass, salt);
      
      await User.create({
        name: 'JJ Dental Admin',
        email: adminEmail,
        password: hashedPassword,
        role: 'admin',
      });
      console.log(`- Seeded default admin user: ${adminEmail}`);
    } else {
      console.log('- Default admin user already exists. Skipping...');
    }

    // 2. Seed Website Content
    const contentBlocks = [
      {
        key: 'hero',
        value: {
          title: 'Premium Dental Care for a Radiant Smile',
          subtitle: 'Experience state-of-the-art treatments with advanced technology in a warm, welcoming environment. Your health and comfort are our top priorities.',
          ctaText: 'Book Appointment',
          emergencyPhone: '+91 9751503942',
          emergencyText: 'Need Urgent Care? Call our 24/7 emergency line',
          badges: [
            { id: 1, title: 'Experienced Dentists', desc: 'Over 15+ years of clinical excellence' },
            { id: 2, title: 'Advanced Technology', desc: 'Modern equipment and digital scans' },
            { id: 3, title: 'Affordable Care', desc: 'Flexible payments & insurance coverage' }
          ]
        }
      },
      {
        key: 'about',
        value: {
          sectionTitle: 'Welcome to JJ Dental Clinic',
          title: 'We are dedicated to providing the highest quality dental treatments',
          description: 'For over a decade, JJ Dental Clinic has been a leader in comprehensive and cosmetic dentistry. We believe in customized treatment plans designed specifically for your goals, keeping you comfortable, informed, and involved in every step of the way. Our clinic features advanced diagnostic tools, dental laser systems, and ergonomic dental suites that make your visit stress-free.',
          bulletPoints: [
            'Comfortable, spa-like clinic environment',
            'Digitally guided implants for precise restoration',
            'Specialized, gentle care for children and seniors',
            'Strict adherence to international sterilization standards'
          ],
          stats: [
            { label: 'Happy Patients', value: '15,000+' },
            { label: 'Years of Smiles', value: '12+' },
            { label: 'Specialist Doctors', value: '6+' },
            { label: 'Success Rate', value: '99.8%' }
          ]
        }
      },
      {
        key: 'contact',
        value: {
          address: '4/39 E,Veerapandiyapuram West Devakottai, Near GH Devakottai, TamilNadu-630302',
          phone: '+91 9751503942',
          whatsapp: '+919751503942',
          email: 'jjdentalclinc@gmail.com',
          workingHours: [
            { days: 'Monday - Friday', hours: '8:00 AM - 7:00 PM' },
            { days: 'Saturday', hours: '9:00 AM - 3:00 PM' },
            { days: 'Sunday', hours: 'Emergency Only' }
          ],
          gmapsEmbedUrl: 'https://maps.google.com/maps?q=4/39%20E,Veerapandiyapuram%20West%20Devakottai,Near%20GH%20Devakottai,TamilNadu-630302&t=&z=15&ie=UTF8&iwloc=&output=embed'
        }
      },
      {
        key: 'services',
        value: [
          { id: 'cleaning', title: 'Teeth Cleaning & Prevention', icon: 'Sparkles', desc: 'Professional scale, polish, and dental exams to maintain healthy teeth, fresh breath, and prevent gum disease.', details: 'Routine check-ups, deep scaling, root planing, and personalized oral hygiene instructions.' },
          { id: 'root-canal', title: 'Root Canal Treatment', icon: 'Activity', desc: 'Gentle, pain-free endodontic therapy using micro-instruments to save infected teeth and eliminate toothache.', details: 'Single-visit root canals, digital pulp imaging, and durable custom crowns.' },
          { id: 'braces', title: 'Braces & Aligners', icon: 'Grid', desc: 'Transform your smile with custom braces or clear invisible aligners (Invisalign) tailored for teens and adults.', details: 'Clear ceramic brackets, metal braces, and 3D-guided custom aligner plans.' },
          { id: 'whitening', title: 'Professional Whitening', icon: 'Sun', desc: 'In-office laser teeth whitening system that brightens your enamel by up to 8 shades in just 45 minutes.', details: 'Custom take-home trays and professional Zoom whitening sessions.' },
          { id: 'implants', title: 'Dental Implants', icon: 'Shield', desc: 'Permanent, natural-looking tooth replacement options using high-quality titanium roots and ceramic crowns.', details: 'Single tooth implants, multiple teeth implants, and All-on-4 full arch rehabilitation.' },
          { id: 'pediatric', title: 'Pediatric Dentistry', icon: 'Heart', desc: 'Friendly, gentle, and fun dental care for infants, children, and teens. We help build lifelong healthy habits.', details: 'Fluoride treatments, dental sealants, space maintainers, and anxiety-free visits.' },
          { id: 'smile-makeover', title: 'Smile Makeover', icon: 'Flame', desc: 'A complete transformation of your smile using a combination of veneers, implants, and alignment therapies.', details: 'Digital smile design, diagnostic mockups, and cosmetic bonding.' },
          { id: 'extraction', title: 'Tooth Extraction', icon: 'Scissors', desc: 'Comfortable, safe extractions of damaged teeth or impacted wisdom teeth under local anesthesia or sedation.', details: 'Surgical extractions, wisdom tooth extraction, and socket preservation.' },
          { id: 'cosmetic', title: 'Cosmetic Dentistry', icon: 'Star', desc: 'Enhance your appearance with cosmetic bonding, composite fillings, and dental veneers that blend in seamlessly.', details: 'Porcelain veneers, cosmetic contouring, and metal-free restorations.' }
        ]
      },
      {
        key: 'team',
        value: [
          { id: 1, name: 'Dr. Jonathan Johnson', role: 'Founder & Chief Implantologist', degree: 'DDS, MS (New York University)', desc: 'With over 15 years of experience, Dr. Johnson specializes in advanced dental implants, digital smile design, and complex reconstructions.', image: 'johnson' },
          { id: 2, name: 'Dr. Sarah Lin', role: 'Lead Orthodontist', degree: 'DDS, MS (Boston University)', desc: 'Dr. Lin is certified in Invisalign and advanced orthodontics, helping both children and adults achieve straight, beautiful smiles.', image: 'lin' },
          { id: 3, name: 'Dr. Marcus Vance', role: 'Pediatric Dentist Specialist', degree: 'DMD (University of Pennsylvania)', desc: 'Known for his gentle and playful approach, Dr. Vance is dedicated to making dental visits a fun and positive experience for kids.', image: 'vance' },
          { id: 4, name: 'Dr. Chloe Ross', role: 'Cosmetic Dentist & Endodontist', degree: 'DDS (Columbia University)', desc: 'Dr. Ross focuses on root canal therapies and cosmetic veneers, restoring function while achieving natural beauty.', image: 'ross' }
        ]
      },
      {
        key: 'faqs',
        value: [
          { q: 'How often should I visit the dentist?', a: 'We recommend visiting the dentist for a routine cleaning and comprehensive checkup at least once every six months to identify and prevent potential dental health issues before they worsen.' },
          { q: 'What should I do in case of a dental emergency?', a: 'If you experience severe tooth pain, a knocked-out tooth, or trauma to the mouth, call our emergency line immediately. We provide prompt 24/7 assistance and priority booking for emergency cases.' },
          { q: 'Are dental implants painful?', a: 'The dental implant procedure is performed under local anesthesia, meaning you will feel little to no discomfort during the surgery. Post-procedure soreness is typically mild and easily managed with standard pain relievers.' },
          { q: 'Do you accept dental insurance?', a: 'Yes, we accept a wide range of dental insurance providers and submit claims on your behalf. Our billing specialists are happy to help you check your coverage and maximize your benefits.' },
          { q: 'What is the difference between braces and clear aligners?', a: 'Braces use fixed metal or ceramic brackets and wires to move teeth, while clear aligners (like Invisalign) are removable plastic trays. Aligners are virtually invisible and make brushing and eating easier, but may not be suitable for highly complex orthodontic cases.' }
        ]
      }
    ];

    // Seed/Update content blocks
    for (const block of contentBlocks) {
      const existingBlock = await Content.findOne({ key: block.key });
      if (!existingBlock) {
        await Content.create(block);
        console.log(`- Seeded content block: ${block.key}`);
      } else {
        // Option to reset/overwrite content if desired. Let's keep it to only seed if empty
        console.log(`- Content block "${block.key}" already exists. Skipping...`);
      }
    }

    // 3. Seed Sample Testimonials
    const sampleTestimonials = [
      {
        name: 'Robert Harris',
        rating: 5,
        treatment: 'Dental Implants',
        comment: 'I lost a front tooth in an accident, and Dr. Johnson restored it with a dental implant. The process was explained step-by-step, painless, and the new tooth looks exactly like my natural teeth! Truly life-changing.',
        status: 'Approved',
      },
      {
        name: 'Jessica Martinez',
        rating: 5,
        treatment: 'Teeth Whitening',
        comment: 'Did the Zoom teeth whitening session and I am blown away by the results. My smile is so bright now! The staff was incredibly welcoming, and the clinic feels like a premium spa.',
        status: 'Approved',
      },
      {
        name: 'David K.',
        rating: 5,
        treatment: 'Invisalign Aligners',
        comment: 'Excellent orthodontic care! Dr. Lin corrected my crowded teeth using clear aligners in just 10 months. Highly recommend JJ Dental Clinic for their professionalism and advanced technologies.',
        status: 'Approved',
      },
      {
        name: 'Elena Rostova',
        rating: 4,
        treatment: 'Teeth Cleaning',
        comment: 'Very thorough cleaning. The dental hygienist was extremely gentle and gave me excellent tips on flossing. The dark/light mode option on their site is also a cool tech-savvy touch!',
        status: 'Approved',
      }
    ];

    const existingTestimonialsCount = await Testimonial.countDocuments();
    if (existingTestimonialsCount === 0) {
      for (const t of sampleTestimonials) {
        await Testimonial.create(t);
      }
      console.log(`- Seeded ${sampleTestimonials.length} sample testimonials.`);
    } else {
      console.log('- Testimonials already present. Skipping...');
    }

    // 4. Seed 1-2 Sample Appointments and Inquiries for demonstration
    const existingAppointmentsCount = await Appointment.countDocuments();
    if (existingAppointmentsCount === 0) {
      await Appointment.create({
        name: 'Alice Cooper',
        phone: '+1 (555) 321-4567',
        email: 'alice@example.com',
        date: new Date(Date.now() + 86400000 * 2).toISOString().split('T')[0], // 2 days from now
        time: '10:00 AM',
        treatment: 'Root Canal Treatment',
        notes: 'Has mild swelling in the lower right molar.',
        status: 'Pending'
      });
      await Appointment.create({
        name: 'Mark Miller',
        phone: '+1 (555) 789-0123',
        email: 'mark@example.com',
        date: new Date(Date.now() + 86400000).toISOString().split('T')[0], // tomorrow
        time: '02:30 PM',
        treatment: 'Teeth Cleaning',
        notes: 'Regular checkup.',
        status: 'Confirmed'
      });
      console.log('- Seeded sample appointments for admin dashboard demo.');
    }

    const existingInquiriesCount = await Inquiry.countDocuments();
    if (existingInquiriesCount === 0) {
      await Inquiry.create({
        name: 'Thomas Anderson',
        email: 'neo@matrix.io',
        phone: '+1 (555) 101-0101',
        subject: 'Invisalign Treatment Cost Inquiry',
        message: 'Hello, I wanted to know if you provide payment installment plans for Invisalign treatments, and what is the typical cost for mild crowding? Thank you.',
        isRead: false
      });
      console.log('- Seeded sample patient inquiries for admin dashboard demo.');
    }

    console.log('Seeding process completed successfully!');
  } catch (error) {
    console.error('Error during seeding:', error);
  }
};

// Run script
seedData().then(() => process.exit(0));
