/* eslint-env node */
import mongoose from 'mongoose';
import Job from '../models/Job.model.js';
import dotenv from 'dotenv';

dotenv.config();

// Sample job data
const jobsData = [
  {
    title: 'Senior Software Engineer',
    department: 'engineering',
    location: 'San Francisco, CA',
    type: 'Full-time',
    experience: '5+ years',
    description: 'We are looking for an experienced software engineer to join our development team and help build innovative car rental solutions.',
    responsibilities: [
      'Design and implement scalable web applications',
      'Collaborate with cross-functional teams to define and ship new features',
      'Write clean, maintainable, and testable code',
      'Participate in code reviews and mentor junior developers',
      'Troubleshoot and debug production issues',
      'Stay up-to-date with emerging technologies and industry trends'
    ],
    requirements: [
      'Bachelor\'s degree in Computer Science or related field',
      '5+ years of experience in software development',
      'Proficiency in JavaScript, React, and Node.js',
      'Experience with cloud platforms (AWS, Azure, or GCP)',
      'Strong understanding of RESTful APIs and microservices',
      'Excellent problem-solving and communication skills'
    ],
    benefits: [
      'Competitive salary and equity package',
      'Comprehensive health, dental, and vision insurance',
      'Unlimited PTO and flexible work arrangements',
      'Professional development budget and conference attendance',
      '401(k) matching program',
      'Free car rental for personal use'
    ]
  },
  {
    title: 'Marketing Manager',
    department: 'sales',
    location: 'New York, NY',
    type: 'Full-time',
    experience: '3+ years',
    description: 'Lead our marketing efforts to expand brand awareness and drive customer acquisition in key markets.',
    responsibilities: [
      'Develop and execute comprehensive marketing strategies',
      'Manage digital marketing campaigns across multiple channels',
      'Analyze campaign performance and optimize for ROI',
      'Collaborate with creative teams to produce compelling content',
      'Coordinate with sales teams to align messaging and goals',
      'Track industry trends and competitor activities'
    ],
    requirements: [
      'Bachelor\'s degree in Marketing, Communications, or related field',
      '3+ years of experience in digital marketing',
      'Proven track record of successful campaign management',
      'Proficiency in marketing automation tools and analytics platforms',
      'Strong written and verbal communication skills',
      'Experience with A/B testing and data-driven decision making'
    ],
    benefits: [
      'Competitive base salary plus performance bonuses',
      'Health, dental, and vision insurance',
      'Generous PTO and holiday schedule',
      '401(k) plan with company matching',
      'Professional development opportunities',
      'Complimentary car rentals for business and personal use'
    ]
  },
  {
    title: 'Fleet Operations Coordinator',
    department: 'operations',
    location: 'Chicago, IL',
    type: 'Full-time',
    experience: '2+ years',
    description: 'Manage vehicle inventory, maintenance schedules, and coordinate with rental locations to ensure optimal fleet availability.',
    responsibilities: [
      'Monitor and optimize vehicle utilization across locations',
      'Coordinate preventive maintenance and repair schedules',
      'Manage vendor relationships for service providers',
      'Track fleet performance metrics and generate reports',
      'Ensure compliance with safety and regulatory standards',
      'Support inventory planning and procurement decisions'
    ],
    requirements: [
      'Associate degree or equivalent experience in logistics or operations',
      '2+ years of experience in fleet management or related field',
      'Strong analytical and problem-solving abilities',
      'Proficiency in Excel and fleet management software',
      'Excellent organizational and communication skills',
      'Ability to work in a fast-paced, deadline-driven environment'
    ],
    benefits: [
      'Competitive salary with performance incentives',
      'Comprehensive benefits package',
      'Paid time off and sick leave',
      '401(k) retirement savings plan',
      'Employee discount on car rentals',
      'Opportunities for career advancement'
    ]
  },
  {
    title: 'Customer Support Specialist',
    department: 'customer',
    location: 'Remote',
    type: 'Full-time',
    experience: '1+ years',
    description: 'Provide exceptional customer service through phone, email, and chat channels to resolve rental inquiries and issues.',
    responsibilities: [
      'Respond to customer inquiries via phone, email, and chat',
      'Resolve rental-related issues and complaints professionally',
      'Process reservations, modifications, and cancellations',
      'Document customer interactions and feedback',
      'Collaborate with other departments to address complex issues',
      'Maintain high customer satisfaction scores and quality metrics'
    ],
    requirements: [
      'High school diploma or equivalent required',
      '1+ years of customer service experience',
      'Excellent communication and interpersonal skills',
      'Ability to multitask and work under pressure',
      'Proficiency in CRM software and Microsoft Office Suite',
      'Flexibility to work various shifts including weekends'
    ],
    benefits: [
      'Competitive hourly wage',
      'Health, dental, and vision insurance options',
      'Paid time off and holiday pay',
      '401(k) plan with company contribution',
      'Tuition reimbursement program',
      'Discounted car rentals for personal use'
    ]
  },
  {
    title: 'Financial Analyst',
    department: 'finance',
    location: 'Boston, MA',
    type: 'Full-time',
    experience: '3+ years',
    description: 'Analyze financial data, prepare reports, and support strategic decision-making for our growing car rental business.',
    responsibilities: [
      'Prepare financial reports and dashboards for management review',
      'Analyze revenue trends and profitability by segment',
      'Support budgeting and forecasting processes',
      'Evaluate investment opportunities and business cases',
      'Monitor key performance indicators and financial metrics',
      'Collaborate with department heads on financial planning'
    ],
    requirements: [
      'Bachelor\'s degree in Finance, Accounting, or related field',
      '3+ years of financial analysis experience',
      'Proficiency in Excel, SQL, and financial modeling',
      'Strong analytical and quantitative skills',
      'Experience with ERP systems and financial software',
      'Excellent written and verbal communication abilities'
    ],
    benefits: [
      'Competitive salary and annual bonus potential',
      'Comprehensive health and wellness benefits',
      'Generous PTO and flexible work options',
      '401(k) plan with employer matching',
      'Professional development and certification support',
      'Employee stock purchase program'
    ]
  },
  {
    title: 'Regional Sales Director',
    department: 'sales',
    location: 'Los Angeles, CA',
    type: 'Full-time',
    experience: '7+ years',
    description: 'Drive revenue growth in the Western region by developing client relationships and leading sales initiatives.',
    responsibilities: [
      'Develop and execute regional sales strategies',
      'Build and maintain relationships with key clients',
      'Lead and mentor sales team members',
      'Analyze market trends and identify growth opportunities',
      'Negotiate contracts and close high-value deals',
      'Collaborate with marketing and operations teams'
    ],
    requirements: [
      'Bachelor\'s degree in Business or related field',
      '7+ years of sales experience, with 3+ years in leadership',
      'Proven track record of exceeding sales targets',
      'Strong negotiation and relationship-building skills',
      'Experience in the automotive or travel industry preferred',
      'Ability to travel frequently within the region'
    ],
    benefits: [
      'Highly competitive base salary plus commission structure',
      'Comprehensive executive benefits package',
      'Performance bonuses and stock options',
      'Company vehicle for business and personal use',
      'Executive coaching and leadership development',
      'Flexible spending accounts and wellness programs'
    ]
  }
];

async function seedJobs() {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/car_rental');
    console.log('Connected to MongoDB');

    // Clear existing jobs
    await Job.deleteMany({});
    console.log('Cleared existing jobs');

    // Insert new jobs
    const jobs = await Job.insertMany(jobsData);
    console.log(`Inserted ${jobs.length} jobs`);

    // Close connection
    mongoose.connection.close();
    console.log('Disconnected from MongoDB');
  } catch (error) {
    console.error('Error seeding jobs:', error);
    mongoose.connection.close();
  }
}

seedJobs();