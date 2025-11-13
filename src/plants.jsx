import { PlantCard } from './PlantCard';

export function Plants({ plants, cart, onAddToCart }) {
  return (
    <div className="plants-grid">
      {plants.map(plant => (
        <PlantCard
          key={plant.id}
          plant={plant}
          cart={cart}
          onAddToCart={onAddToCart}
        />
      ))}
    </div>
  );
}