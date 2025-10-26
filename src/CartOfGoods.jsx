import { useState } from "react";

const CartOfGoods = () => {
  const [cart, setCart] = useState([
    { id: 1, title: "Футболка", count: 1 },
    { id: 2, title: "Кепка", count: 2 },
  ]);

  const handlePlus = (id) => {
    setCart((prevCart) =>
      prevCart.map((item) =>
        item.id === id ? { ...item, count: item.count + 1 } : item
      )
    );
  };

  const handleDelete = (id) => {
    setCart((prevCart) => prevCart.filter((item) => item.id !== id));
  };

  const handleClearCart = () => {
    setCart([]);
  };

  return (
    <>
      <div>
        <h1>Корзина товаров</h1>
        {cart.map((item) => (
          <div>
            <h2>
              {item.title} (Количество: {item.count})
            </h2>
            <button onClick={() => handlePlus(item.id)}>+1</button>
            <button onClick={() => handleDelete(item.id)}>"Удалить"</button>
          </div>
        ))}
        <button onClick={handleClearCart}>"Очистить корзину"</button>
      </div>
    </>
  );
};

export default CartOfGoods;
