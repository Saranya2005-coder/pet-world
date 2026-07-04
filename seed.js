const mongoose = require('mongoose');
const dotenv = require('dotenv');
const dns = require('dns');
const User = require('./models/User');
const Pet = require('./models/Pet');
const Product = require('./models/Product');
const Service = require('./models/Service');
const Testimonial = require('./models/Testimonial');

dns.setServers(['8.8.8.8', '1.1.1.1']);

dotenv.config();

const seedData = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('MongoDB connected for seeding...');

    // Clear existing data
    await Promise.all([
      User.deleteMany({}),
      Pet.deleteMany({}),
      Product.deleteMany({}),
      Service.deleteMany({}),
      Testimonial.deleteMany({})
    ]);
    console.log('Cleared existing data');

    // Seed Admin User
    await User.create({
      name: 'Admin',
      email: process.env.ADMIN_EMAIL,
      password: process.env.ADMIN_PASSWORD,
      role: 'admin',
      phone: '+91 9876543210',
      address: '123 Pet Street, New Delhi'
    });
    console.log('Admin user created');

    // Seed Demo User
    await User.create({
      name: 'Rahul Verma',
      email: 'rahul@example.com',
      password: 'password123',
      role: 'user',
      phone: '+91 9876543211',
      address: '456 Green Avenue, Mumbai'
    });
    console.log('Demo user created');

    // Seed Pets
    const pets = [
      {
        name: 'Max', breed: 'Golden Retriever', age: '2 Years', gender: 'Male',
        size: 'Large', color: 'Golden', weight: '32 kg', category: 'Dog', price: 25000,
        description: 'Friendly and well-trained Golden Retriever. Great with children and other pets. Fully vaccinated and health-checked.',
        vaccinated: true, healthStatus: 'Excellent', temperament: 'Friendly & Playful',
        goodWithKids: true, goodWithPets: true, likes: 'Fetch, swimming, belly rubs',
        dislikes: 'Loud noises, being alone', specialNeeds: 'Regular brushing needed', status: 'Available',
        image: 'https://images.unsplash.com/photo-1552053831-71594a27632d?w=400&h=300&fit=crop'
      },
      {
        name: 'Bella', breed: 'Persian Cat', age: '1 Year', gender: 'Female',
        size: 'Medium', color: 'White', weight: '4.5 kg', category: 'Cat', price: 15000,
        description: 'Beautiful white Persian cat with stunning blue eyes. Loves to cuddle and is litter-box trained.',
        vaccinated: true, healthStatus: 'Excellent', temperament: 'Calm & Affectionate',
        goodWithKids: true, goodWithPets: false, likes: 'Sunbathing, feather toys, catnip',
        dislikes: 'Loud environments, other cats', specialNeeds: 'Daily grooming required', status: 'Available',
        image: 'https://images.unsplash.com/photo-1574158622682-e40e69881006?w=400&h=300&fit=crop'
      },
      {
        name: 'Charlie', breed: 'Cockatiel', age: '6 Months', gender: 'Male',
        size: 'Small', color: 'Grey & Yellow', weight: '100 g', category: 'Bird', price: 5000,
        description: 'Talking cockatiel that loves to whistle. Hand-raised and very friendly with humans.',
        vaccinated: true, healthStatus: 'Good', temperament: 'Social & Chatty',
        goodWithKids: true, goodWithPets: true, likes: 'Whistling, mirrors, millet treats',
        dislikes: 'Drafts, cold weather', specialNeeds: 'Needs daily out-of-cage time', status: 'Available',
        image: 'https://images.unsplash.com/photo-1552728089-57bdde30beb3?w=400&h=300&fit=crop'
      },
      {
        name: 'Snowy', breed: 'Holland Lop', age: '3 Months', gender: 'Female',
        size: 'Small', color: 'White', weight: '1.2 kg', category: 'Rabbit', price: 3000,
        description: 'Adorable white Holland Lop rabbit. Very playful and loves to hop around. Perfect family pet.',
        vaccinated: false, healthStatus: 'Good', temperament: 'Playful & Curious',
        goodWithKids: true, goodWithPets: false, likes: 'Carrots, tunnel toys, hopping',
        dislikes: 'Being picked up suddenly', specialNeeds: 'Needs chew toys for dental health', status: 'Available',
        image: 'https://images.unsplash.com/photo-1535241749838-299277b6305f?w=400&h=300&fit=crop'
      },
      {
        name: 'Goldie', breed: 'Koi Fish', age: '1 Year', gender: 'Male',
        size: 'Small', color: 'Orange & White', weight: '500 g', category: 'Fish', price: 1500,
        description: 'Beautiful orange Koi fish. Perfect for garden ponds or large aquariums. Healthy and active.',
        vaccinated: false, healthStatus: 'Excellent', temperament: 'Peaceful',
        goodWithKids: true, goodWithPets: true, likes: 'Floating plants, pond pellets',
        dislikes: 'Sudden water changes', specialNeeds: 'Requires pond with filtration', status: 'Available',
        image: 'https://images.unsplash.com/photo-1520366498724-709889c0c685?w=400&h=300&fit=crop'
      },
      {
        name: 'Hammy', breed: 'Syrian Hamster', age: '2 Months', gender: 'Male',
        size: 'Small', color: 'Golden Brown', weight: '150 g', category: 'Hamster', price: 800,
        description: 'Tiny and cute Syrian hamster. Great first pet for kids. Comes with a starter cage.',
        vaccinated: false, healthStatus: 'Good', temperament: 'Active & Nocturnal',
        goodWithKids: true, goodWithPets: false, likes: 'Wheel running, sunflower seeds, hiding',
        dislikes: 'Bright lights, loud music', specialNeeds: 'Needs exercise wheel', status: 'Available',
        image: 'https://images.unsplash.com/photo-1425082661705-1834bfd09dca?w=400&h=300&fit=crop'
      }
    ];
    await Pet.insertMany(pets);
    console.log('Sample pets created');

    // Seed Products
    const products = [
      { name: 'Premium Dog Food 5kg', category: 'Food', price: 2499, description: 'High-protein nutrition with real chicken and vegetables. Complete balanced diet for adult dogs.', stock: 50, rating: 4.5 },
      { name: 'Cat Toy Set (10 pcs)', category: 'Toys', price: 599, description: 'Assorted cat toys including feather wand, mice, balls, and crinkle toys. Hours of fun!', stock: 100, rating: 4.2 },
      { name: 'Pet Grooming Kit', category: 'Grooming', price: 1299, description: 'Complete grooming kit with brush, comb, nail clipper, and shampoo. Suitable for all pet types.', stock: 75, rating: 4.0 },
      { name: 'Orthopedic Pet Bed', category: 'Beds', price: 3499, description: 'Memory foam orthopedic bed for senior pets. Removable, washable cover. Available in 3 sizes.', stock: 30, rating: 4.8 },
      { name: 'Stainless Steel Bowls Set', category: 'Bowls', price: 799, description: 'Set of 2 stainless steel bowls with non-slip base. Dishwasher safe. 500ml capacity each.', stock: 200, rating: 4.3 },
      { name: 'Pet First Aid Kit', category: 'Healthcare', price: 999, description: 'Essential first aid supplies for your pet. Includes bandages, antiseptic, tick remover, and more.', stock: 60, rating: 4.1 },
      { name: 'Dog Leash & Harness', category: 'Accessories', price: 899, description: 'Adjustable no-pull harness with matching leash. Reflective strips for night walks. Sizes S/M/L.', stock: 150, rating: 4.6 },
      { name: 'Dental Chew Sticks (30 pcs)', category: 'Food', price: 449, description: 'Natural dental chews that clean teeth and freshen breath. Grain-free and vet recommended.', stock: 120, rating: 4.4 }
    ];
    await Product.insertMany(products);
    console.log('Sample products created');

    // Seed Services
    const services = [
      { name: 'Full Grooming Package', description: 'Complete grooming including bath, haircut, nail trimming, ear cleaning, and styling. Premium products used.', price: 1499, duration: '2-3 Hours', category: 'Grooming' },
      { name: 'General Health Checkup', description: 'Complete physical examination by certified veterinarian. Includes vaccination consultation.', price: 999, duration: '30-45 Mins', category: 'Veterinary' },
      { name: 'Basic Obedience Training', description: '8-session training program covering sit, stay, come, heel, and basic commands. Positive reinforcement methods.', price: 4999, duration: '4 Weeks', category: 'Training' },
      { name: 'Pet Boarding (Per Night)', description: 'Safe and comfortable overnight boarding with proper care, feeding, walks, and playtime. CCTV monitored.', price: 799, duration: '24 Hours', category: 'Boarding' },
      { name: 'Dog Walking Service', description: 'Professional dog walking service. 30-minute walk with playtime. Available Mon-Sat.', price: 299, duration: '30 Mins', category: 'Walking' },
      { name: 'Vaccination Services', description: 'Complete vaccination packages for dogs and cats. DHPP, Rabies, Bordetella available.', price: 1299, duration: '15-20 Mins', category: 'Veterinary' }
    ];
    await Service.insertMany(services);
    console.log('Sample services created');

    // Seed Testimonials
    const testimonials = [
      { name: 'Priya Sharma', email: 'priya@example.com', message: 'Pet World is amazing! I adopted my cat Bella from here and the process was so smooth. The staff is incredibly helpful and caring.', rating: 5, approved: true },
      { name: 'Amit Patel', email: 'amit@example.com', message: 'Great quality products at reasonable prices. My dog loves the food I buy from here. Delivery is always on time. Highly recommended!', rating: 5, approved: true },
      { name: 'Neha Gupta', email: 'neha@example.com', message: 'The grooming service is top-notch! My Golden Retriever Max always comes back looking fabulous. The groomers are very gentle with him.', rating: 4, approved: true },
      { name: 'Vikram Singh', email: 'vikram@example.com', message: 'Excellent veterinary services. Dr. Rajesh was very thorough with the checkup and explained everything clearly. My pet is in good hands!', rating: 5, approved: true },
      { name: 'Ananya Reddy', email: 'ananya@example.com', message: 'Pet boarding service gave me peace of mind during my vacation. Regular updates and my cat was well taken care of. Will definitely use again.', rating: 4, approved: true }
    ];
    await Testimonial.insertMany(testimonials);
    console.log('Sample testimonials created');

    console.log('\n🎉 Seed data created successfully!');
    console.log('Default Admin: admin@petworld.com / Admin@123');
    console.log('Demo User: rahul@example.com / password123\n');

    process.exit(0);
  } catch (error) {
    console.error('Seeding error:', error);
    process.exit(1);
  }
};

seedData();
