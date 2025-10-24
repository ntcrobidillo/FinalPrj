// src/pages/ProductListingPage.jsx
import React from 'react';
import Header from '../components/Header';
import PlantCard from '../components/PlantCard';

// --- Data for Plants (Define your 6 unique plants here) ---
const plants = [
    {
        id: 'p001',
        name: 'Snake Plant',
        price: 25.99,
        image: '/images/snake-plant.jpg', // Path relative to public folder
        description: 'Hardy and low-maintenance, excellent for air purification.',
        categories: ['air-purifying', 'easy-care']
    },
    {
        id: 'p002',
        name: 'Peace Lily',
        price: 32.50,
        image: '/images/peace-lily.jpg',
        description: 'Elegant white blooms, known for removing toxins from air.',
        categories: ['air-purifying']
    },
    {
        id: 'p003',
        name: 'Lavender Plant',
        price: 18.75,
        image: '/images/lavender.jpg',
        description: 'Known for its soothing fragrance and beautiful purple flowers.',
        categories: ['aromatic-fragrant', 'easy-care']
    },
    {
        id: 'p004',
        name: 'Spider Plant',
        price: 15.00,
        image: '/images/spider-plant.jpg',
        description: 'Easy to grow and propagate, great for beginners and air purification.',
        categories: ['air-purifying', 'easy-care']
    },
    {
        id: 'p005',
        name: 'Aloe Vera',
        price: 20.00,
        image: '/images/aloe-vera.jpg',
        description: 'Medicinal plant with soothing gel, requires minimal watering.',
        categories: ['easy-care']
    },
    {
        id: 'p006',
        name: 'Fiddle-leaf Fig',
        price: 55.00,
        image: '/images/fiddle-leaf-fig.jpg',
        description: 'A popular indoor tree with large, violin-shaped leaves, adds dramatic flair.',
        categories: ['statement-plants']
    }
];


function ProductListingPage() {
  const airPurifyingPlants = plants.filter(plant => plant.categories.includes('air-purifying'));
  const aromaticPlants = plants.filter(plant => plant.categories.includes('aromatic-fragrant'));
  const easyCarePlants = plants.filter(plant => plant.categories.includes('easy-care'));
  const statementPlants = plants.filter(plant => plant.categories.includes('statement-plants'));


  return (
    <>
      <Header />
      <main className="product-listing">
        <h2>Our Beautiful Houseplants</h2>

        <section className="plant-category">
            <h3>Air Purifying</h3>
            <div className="plant-grid">
                {airPurifyingPlants.map(plant => (
                    <PlantCard key={plant.id} plant={plant} />
                ))}
            </div>
        </section>

        <section className="plant-category">
            <h3>Aromatic & Fragrant</h3>
            <div className="plant-grid">
                {aromaticPlants.map(plant => (
                    <PlantCard key={plant.id} plant={plant} />
                ))}
            </div>
        </section>

        <section className="plant-category">
            <h3>Easy Care</h3>
            <div className="plant-grid">
                {easyCarePlants.map(plant => (
                    <PlantCard key={plant.id} plant={plant} />
                ))}
            </div>
        </section>

        {statementPlants.length > 0 && (
            <section className="plant-category">
                <h3>Statement Plants</h3>
                <div className="plant-grid">
                    {statementPlants.map(plant => (
                        <PlantCard key={plant.id} plant={plant} />
                    ))}
                </div>
            </section>
        )}
      </main>
    </>
  );
}

export default ProductListingPage;