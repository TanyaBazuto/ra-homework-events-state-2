import '../productCards.css';

const ShopCard = ({ product }) => {
    return (
      <div className="shop-card">
        <div className="shop-card-header">
          <h3 className="shop-card-name">{product.name.toUpperCase()}</h3>
          <p className="shop-card-color">{product.color}</p>
        </div>
        <div className="shop-card-image">
          <img src={product.img} alt={product.name} />
        </div>
        <div className="shop-card-footer">
          <p className="shop-card-price">${product.price}</p>
          <button className="add-to-cart">Add to Cart</button>
        </div>
      </div>
    );
};

const CardsView = ({ cards }) => {
  return (
    <div className="cards-view">
      {cards.map((product, index) => (
        <ShopCard key={index} product={product} />
      ))}
    </div>
  );
};

export default CardsView;