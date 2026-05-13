// import { useEffect, useState } from "react";
// import { useDispatch,useSelector } from "react-redux";
// import { addToCart,decreaseQuantity } from "./slices/cartSlice";

// function App() {
//   const [products, setProducts] = useState([]);
//   const [isCartOpen, setIsCartOpen] = useState(false);
//   const [loading, setLoading] = useState(true);
//   // const [cart, setCart] = useState([]);
//   const {cart,totalItems,subtotal}=useSelector((state)=> state.cart)
//   const dispatch=useDispatch()

//   useEffect(() => {
//     fetch("https://fakestoreapi.com/products")
//       .then((res) => res.json())
//       .then((data) => {
//         setProducts(data);
//         setLoading(false);
//       })  
//       .catch(() => setLoading(false));
//   }, []);

//   // const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
//   // const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity,0);

//   // function addToCart(product) {
//   //   const productInCart = cart.find((item) => item.id === product.id);

//   //   if (productInCart) {
//   //     const updatedCart = cart.map((item) =>
//   //       item.id === product.id
//   //         ? { ...item, quantity: item.quantity + 1 }
//   //         : item
//   //     );
//   //     setCart(updatedCart);
//   //   } else {
//   //     setCart([...cart, { ...product, quantity: 1 }]);
//   //   }
//   // }

//   // function decreaseQuantity(productId) {
//   //   const updatedCart = cart
//   //     .map((item) =>
//   //       item.id === productId ? { ...item, quantity: item.quantity - 1 } : item
//   //     )
//   //     .filter((item) => item.quantity > 0);

//   //   setCart(updatedCart);
//   // }

//   return (
//     <>
//       <style>{`
//         * {
//           box-sizing: border-box;
//         }

//         body {
//           margin: 0;
//           font-family: Inter, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
//           background: #f6f7fb;
//           color: #182033;
//         }

//         button {
//           font: inherit;
//         }

//         .shop-page {
//           min-height: 100vh;
//           padding: 24px;
//         }

//         .topbar {
//           display: flex;
//           align-items: center;
//           justify-content: space-between;
//           gap: 16px;
//           max-width: 1180px;
//           margin: 0 auto 26px;
//         }

//         .brand h1 {
//           margin: 0;
//           font-size: clamp(1.8rem, 4vw, 3.2rem);
//           line-height: 1;
//         }

//         .brand p {
//           margin: 8px 0 0;
//           color: #606b80;
//         }

//         .cart-pill {
//           display: inline-flex;
//           align-items: center;
//           justify-content: center;
//           min-width: 116px;
//           min-height: 44px;
//           padding: 10px 16px;
//           border-radius: 999px;
//           background: #182033;
//           color: #fff;
//           font-weight: 700;
//           white-space: nowrap;
//           border: 0;
//           cursor: pointer;
//         }

//         .shop-layout {
//           max-width: 1180px;
//           margin: 0 auto;
//         }

//         .loading {
//           padding: 50px 0;
//           text-align: center;
//           color: #606b80;
//           font-size: 1.1rem;
//         }

//         .cart-overlay {
//           position: fixed;
//           inset: 0;
//           background: rgba(24, 32, 51, 0.45);
//           display: flex;
//           justify-content: flex-end;
//           z-index: 10;
//         }

//         .cart-panel {
//           width: min(390px, 100%);
//           min-height: 100vh;
//           overflow-y: auto;
//           border-radius: 0;
//         }

//         .close-cart {
//           width: 34px;
//           height: 34px;
//           border: 1px solid #d8dde8;
//           border-radius: 8px;
//           background: #fff;
//           cursor: pointer;
//           font-size: 1.3rem;
//           line-height: 1;
//         }

//         .shop-layout {
//           max-width: 1180px;
//           margin: 0 auto;
//           align-items: start;
//         }

//         .products {
//           display: grid;
//           grid-template-columns: repeat(3, minmax(0, 1fr));
//           gap: 18px;
//         }

//         .product-card,
//         .cart-panel {
//           background: #fff;
//           border: 1px solid #e4e7ef;
//           border-radius: 8px;
//           box-shadow: 0 12px 30px rgba(24, 32, 51, 0.06);
//         }

//         .product-card {
//           overflow: hidden;
//         }

//         .product-image {
//           width: 100%;
//           aspect-ratio: 4 / 3;
//           object-fit: cover;
//           display: block;
//         }

//         .product-body {
//           padding: 16px;
//         }

//         .category {
//           margin: 0 0 6px;
//           color: #d05b36;
//           font-size: 0.78rem;
//           font-weight: 800;
//           text-transform: uppercase;
//           letter-spacing: 0;
//         }

//         .product-name {
//           margin: 0;
//           font-size: 1.05rem;
//         }

//         .product-footer {
//           display: flex;
//           align-items: center;
//           justify-content: space-between;
//           gap: 12px;
//           margin-top: 18px;
//         }

//         .price {
//           font-weight: 800;
//           font-size: 1.05rem;
//         }

//         .add-button,
//         .checkout-button {
//           border: 0;
//           border-radius: 8px;
//           background: #26715d;
//           color: #fff;
//           cursor: pointer;
//           font-weight: 800;
//           min-height: 42px;
//           padding: 10px 14px;
//           transition: transform 0.2s ease, background 0.2s ease;
//         }

//         .add-button:hover,
//         .checkout-button:hover {
//           background: #1d5b4a;
//           transform: translateY(-1px);
//         }

//         .cart-panel {
//           padding: 18px;
//         }

//         .cart-header {
//           display: flex;
//           align-items: center;
//           justify-content: space-between;
//           gap: 12px;
//           margin-bottom: 16px;
//         }

//         .cart-header h2 {
//           margin: 0;
//           font-size: 1.25rem;
//         }

//         .cart-count {
//           color: #606b80;
//           font-weight: 700;
//         }

//         .empty-cart {
//           margin: 28px 0;
//           color: #606b80;
//           text-align: center;
//         }

//         .cart-items {
//           display: grid;
//           gap: 14px;
//         }

//         .cart-item {
//           display: grid;
//           grid-template-columns: 62px minmax(0, 1fr);
//           gap: 12px;
//           align-items: center;
//           padding-bottom: 14px;
//           border-bottom: 1px solid #eef0f5;
//         }

//         .cart-item img {
//           width: 62px;
//           height: 62px;
//           border-radius: 8px;
//           object-fit: cover;
//         }

//         .cart-item h3 {
//           margin: 0 0 6px;
//           font-size: 0.95rem;
//         }

//         .cart-item-row {
//           display: flex;
//           align-items: center;
//           justify-content: space-between;
//           gap: 10px;
//         }

//         .quantity-controls {
//           display: inline-flex;
//           align-items: center;
//           gap: 8px;
//           min-width: 96px;
//         }

//         .quantity-controls button {
//           width: 30px;
//           height: 30px;
//           border: 1px solid #d8dde8;
//           border-radius: 8px;
//           background: #fff;
//           color: #182033;
//           cursor: pointer;
//           font-weight: 900;
//         }

//         .quantity-controls span {
//           min-width: 18px;
//           text-align: center;
//           font-weight: 800;
//         }

//         .cart-total {
//           display: flex;
//           align-items: center;
//           justify-content: space-between;
//           gap: 12px;
//           margin-top: 18px;
//           padding-top: 16px;
//           border-top: 2px solid #eef0f5;
//           font-size: 1.15rem;
//           font-weight: 900;
//         }

//         .checkout-button {
//           width: 100%;
//           margin-top: 16px;
//           background: #d05b36;
//         }

//         .checkout-button:hover {
//           background: #ad4829;
//         }

//         @media (max-width: 980px) {
//           .products {
//             grid-template-columns: repeat(2, minmax(0, 1fr));
//           }
//         }

//         @media (max-width: 620px) {
//           .shop-page {
//             padding: 16px;
//           }

//           .topbar {
//             align-items: flex-start;
//             flex-direction: column;
//           }

//           .cart-pill {
//             width: 100%;
//           }

//           .products {
//             grid-template-columns: 1fr;
//           }

//           .product-footer {
//             align-items: stretch;
//             flex-direction: column;
//           }
//         }
//       `}</style>

//       <main className="shop-page">
//         <header className="topbar">
//           <div className="brand">
//             <h1>SwiftCart</h1>
//             <p>Simple picks for everyday shopping.</p>
//           </div>
//           <button className="cart-pill" onClick={() => setIsCartOpen(true)}>
//             Cart: {totalItems} items
//           </button>
//         </header>

//         <section className="shop-layout">
//           {loading ? (
//             <p className="loading">Loading products...</p>
//           ) : (
//             <div className="products">
//               {products.map((product) => {
//                 const cartProduct = cart.find((item) => item.id === product.id);

//                 return (
//                   <article className="product-card" key={product.id}>
//                     <img
//                       className="product-image"
//                       src={product.image}
//                       alt={product.title}
//                     />
//                     <div className="product-body">
//                       <p className="category">{product.category}</p>
//                       <h2 className="product-name">{product.title}</h2>
//                       <div className="product-footer">
//                         <span className="price">${product.price}</span>
//                         {cartProduct ? (
//                           <div className="quantity-controls">
//                             <button onClick={() => dispatch(decreaseQuantity(product.id))}>
//                               -
//                             </button>
//                             <span>{cartProduct.quantity}</span>
//                             <button onClick={() => dispatch(addToCart(product))}>+</button>
//                           </div>
//                         ) : (
//                           <button
//                             className="add-button"
//                             onClick={() => dispatch(addToCart(product))}
//                           >
//                             Add to Cart
//                           </button>
//                         )}
//                       </div>
//                     </div>
//                   </article>
//                 );
//               })}
//             </div>
//           )}
//         </section>

//         {isCartOpen && (
//           <div className="cart-overlay">
//             <aside className="cart-panel" aria-label="Shopping cart">
//               <div className="cart-header">
//                 <h2>Your Cart</h2>
//                 <button className="close-cart" onClick={() => setIsCartOpen(false)}>
//                   x
//                 </button>
//               </div>
//               <span className="cart-count">{totalItems} items</span>

//               {cart.length === 0 ? (
//                 <p className="empty-cart">Your cart is empty.</p>
//               ) : (
//                 <>
//                   <div className="cart-items">
//                     {cart.map((item) => (
//                       <div className="cart-item" key={item.id}>
//                         <img src={item.image} alt={item.title} />
//                         <div>
//                           <h3>{item.title}</h3>
//                           <div className="cart-item-row">
//                             <span>${item.price}</span>
//                             <div className="quantity-controls">
//                               <button
//                                 aria-label={`Decrease ${item.title}`}
//                                 onClick={() => dispatch(decreaseQuantity(item.id))}
//                               >
//                                 -
//                               </button>
//                               <span>{item.quantity}</span>
//                               <button
//                                 aria-label={`Increase ${item.title}`}
//                                 onClick={() => dispatch(addToCart(item))}
//                               >
//                                 +
//                               </button>
//                             </div>
//                           </div>
//                         </div>
//                       </div>
//                     ))}
//                   </div>

//                   <div className="cart-total">
//                     <span>Total</span>
//                     <span>${subtotal.toFixed(2)}</span>
//                   </div>
//                   <button className="checkout-button">Checkout</button>
//                 </>
//               )}
//             </aside>
//           </div>
//         )}
//       </main>
//     </>
//   );
// }

// export default App;



import React, { useState } from "react";

function App() {
  const [count, setCount] = useState(0);
  const [text, setText] = useState("");

  const square = () => {
    console.log("Calculating...");
    return count * count;
  };

  return (
    <div>
      <h2>Square: {square()}</h2>

      <button onClick={() => setCount(count + 1)}>
        Increment
      </button>

      <input
        type="text"
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
    </div>
  );
}

export default App;













