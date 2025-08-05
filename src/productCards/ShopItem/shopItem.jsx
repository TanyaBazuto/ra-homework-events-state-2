const ShopItem = ({ item }) => {
  return (
    <div className="shop-item">
      <div className="shop-item-image">
        <img src={item.img} alt={item.name} />
      </div>
      <div className="shop-item-name">{item.name}</div>
      <div className="shop-item-color">{item.color}</div>
      <div className="shop-item-price">${item.price}</div>
      <button className="add-to-cart">Add to Cart</button>
    </div>
  );
};

export default ShopItem;