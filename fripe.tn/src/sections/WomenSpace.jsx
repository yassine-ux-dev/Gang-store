// import React, { useState } from "react";
// import ProductCardWithLike from "./product-card-with-like";
// import { Heart } from "lucide-react";
// import { Link } from "react-router";
// import Sac1 from "../assets/images/P1.jpg";
// import Sac2 from "../assets/images/P2.jpg";
// import Sac3 from "../assets/images/P3.jpg";
// import Sac4 from "../assets/images/P4.jpg";
// import Sac5 from "../assets/images/P5.jpg";
// import Sac6 from "../assets/images/P6.jpg";

// import Footer from "../Footer";
// import Layout from "../components/Layout";

// const sampleProducts = [
//   { id: 1, image: Sac1, name: "Sac 1", price: 1200.0 },
//   { id: 2, image: Sac2, name: "Sac 2", price: 1200.0 },
//   { id: 3, image: Sac3, name: "Sac 3", price: 1200.0 },
//   { id: 4, image: Sac4, name: "Sac 4", price: 1200.0 },
//   { id: 5, image: Sac5, name: "Sac 5", price: 1200.0 },
//   { id: 6, image: Sac6, name: "Sac 6", price: 1200.0 },
// ];

// const WomenSpace = () => {
//   const [visibleImages, setVisibleImages] = useState(8);

//   const showMore = () => {
//     setVisibleImages((prev) => Math.min(prev + 4, sampleProducts.length));
//   };

//   return (
//     <section className="w-full min-h-[300px]">
//       <div className="justify-center  pt-0 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 ">
//         {sampleProducts.map((product, index) => (
//           <ProductCardWithLike
//             key={product.id}
//             product={product}
//             initialLiked={index === 1 || index === 4} // Pre-like some items for demo
//           />
//         ))}
//       </div>

//       {/* Bouton "Voir plus" */}
//       {visibleImages < sampleProducts.length && (
//         <div className="flex justify-center mt-4">
//           <button
//             onClick={showMore}
//             className="flex px-8 py-4 bg-black mb-10 items-center text-white text-sm font-light rounded-full hover:bg-gray-800 transition"
//           >
//             Voir plus
//           </button>
//         </div>
//       )}
//     </section>
//   );
// };

// export default WomenSpace;
