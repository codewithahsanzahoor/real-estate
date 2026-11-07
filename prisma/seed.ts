import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  const properties = [
    {
      title: 'Modern Villa with Pool',
      description: 'Beautiful 4-bedroom villa with stunning pool view. Located in a quiet neighborhood.',
      price: 850000,
      bedrooms: 4,
      bathrooms: 3,
      area: 2500,
      type: 'Villa',
      location: 'Los Angeles, CA',
      image: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=800',
      amenities: JSON.stringify(['Parking', 'Pool', 'Garden', 'AC']),
    },
    {
      title: 'Downtown Apartment',
      description: 'Spacious 2-bedroom apartment in the heart of downtown.',
      price: 450000,
      bedrooms: 2,
      bathrooms: 2,
      area: 1200,
      type: 'Apartment',
      location: 'New York, NY',
      image: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800',
      amenities: JSON.stringify(['Parking', 'AC', 'Gym']),
    },
    {
      title: 'Suburban Family House',
      description: 'Perfect family home with large backyard and two-car garage.',
      price: 650000,
      bedrooms: 3,
      bathrooms: 2,
      area: 1800,
      type: 'House',
      location: 'Chicago, IL',
      image: 'https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=800',
      amenities: JSON.stringify(['Parking', 'Garden', 'AC']),
    },
    {
      title: 'Luxury Penthouse',
      description: 'Exclusive penthouse with panoramic city views and smart home tech.',
      price: 1200000,
      bedrooms: 3,
      bathrooms: 3,
      area: 3000,
      type: 'Apartment',
      location: 'Miami, FL',
      image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800',
      amenities: JSON.stringify(['Parking', 'Pool', 'Gym', 'AC']),
    },
    {
      title: 'Cozy Studio',
      description: 'Affordable studio perfect for singles. Fully furnished.',
      price: 250000,
      bedrooms: 1,
      bathrooms: 1,
      area: 600,
      type: 'Apartment',
      location: 'San Francisco, CA',
      image: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800',
      amenities: JSON.stringify(['AC']),
    },
    {
      title: 'Country Estate',
      description: 'Expansive property on 5 acres with complete privacy.',
      price: 1500000,
      bedrooms: 5,
      bathrooms: 4,
      area: 4500,
      type: 'Villa',
      location: 'Austin, TX',
      image: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=800',
      amenities: JSON.stringify(['Parking', 'Pool', 'Garden']),
    },
    {
      title: 'Urban Loft',
      description: 'Industrial-style loft with high ceilings and exposed brick.',
      price: 550000,
      bedrooms: 2,
      bathrooms: 2,
      area: 1500,
      type: 'Apartment',
      location: 'Seattle, WA',
      image: 'https://images.unsplash.com/photo-1493809842364-78817add7ffb?w=800',
      amenities: JSON.stringify(['Parking', 'AC']),
    },
    {
      title: 'Beachfront Property',
      description: 'Stunning beachfront home with direct ocean access.',
      price: 2000000,
      bedrooms: 4,
      bathrooms: 3,
      area: 2800,
      type: 'House',
      location: 'San Diego, CA',
      image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800',
      amenities: JSON.stringify(['Parking', 'Pool', 'Garden', 'AC']),
    },
    {
      title: 'Mountain Retreat',
      description: 'Peaceful cabin in the mountains, perfect weekend getaway.',
      price: 400000,
      bedrooms: 3,
      bathrooms: 2,
      area: 1600,
      type: 'House',
      location: 'Denver, CO',
      image: 'https://images.unsplash.com/photo-1518780664697-55e3ad937233?w=800',
      amenities: JSON.stringify(['Parking', 'Garden']),
    },
    {
      title: 'City Center Condo',
      description: 'Modern condo with all amenities, walking distance to everything.',
      price: 380000,
      bedrooms: 2,
      bathrooms: 1,
      area: 1000,
      type: 'Apartment',
      location: 'Boston, MA',
      image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800',
      amenities: JSON.stringify(['Parking', 'Gym', 'AC']),
    },
    {
      title: 'Historic Townhouse',
      description: 'Charming townhouse with original features and updated kitchen.',
      price: 720000,
      bedrooms: 3,
      bathrooms: 2,
      area: 2000,
      type: 'House',
      location: 'Philadelphia, PA',
      image: 'https://images.unsplash.com/photo-1605146769289-440113cc3d00?w=800',
      amenities: JSON.stringify(['Garden', 'AC']),
    },
    {
      title: 'Lakefront Cottage',
      description: 'Quaint cottage on a serene lake, perfect for relaxation.',
      price: 350000,
      bedrooms: 2,
      bathrooms: 1,
      area: 1200,
      type: 'House',
      location: 'Minneapolis, MN',
      image: 'https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?w=800',
      amenities: JSON.stringify(['Parking', 'Garden']),
    },
  ];

  for (const property of properties) {
    await prisma.property.create({ data: property });
  }

  console.log('Seed data created successfully');
}

main()
  .catch((e) => console.error(e))
  .finally(async () => {
    await prisma.$disconnect();
  });