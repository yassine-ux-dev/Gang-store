// import React from "react";
// import { useEffect } from "react";
// import image from "../assets/images/MenC.jpg";
// import Nav from "../components/Nav";
// import HommeSpace from "../sections/HommeSpace";
// export default function MenZone() {
//   useEffect(() => {
//     window.scrollTo(0, 0);
//   }, []);
//   const categories = [
//     "DENIM",
//     "T-SHIRTS",
//     "SHIRTS",
//     "SHORTS",
//     "TROUSERS",
//     "JOGGERS & SWEATSHIRTS",
//     "JEANS",
//     "VESTS",
//     "JERSEY",
//   ];

//   const handleShopClick = () => {
//     console.log("Shop the edit clicked");
//   };

//   const handleCategoryClick = (category) => {
//     console.log(`${category} clicked`);
//   };

//   return (
//     <div className="flex relative flex-col w-full" id="shop-men-section">
//       <Nav />
//       {/* Hero Section */}
//       <div className="relative h-[500px] w-full overflow-hidden">
//         <img
//           src={image}
//           alt="Men Basic"
//           className="absolute inset-0 h-full w-full object-cover"
//         />
//         {/* Content Overlay */}
//         <div className="absolute inset-0 flex flex-col items-center justify-center text-center text-white">
//           <h1 className="mb-6 text-5xl font-light tracking-wide md:text-6xl">
//             {"Men's Basics"}
//           </h1>
//         </div>
//       </div>

//       {/* Description Text */}
//       <div className="bg-white px-4 py-6 text-center">
//         <p className="mx-auto max-w-4xl text-sm text-gray-700 md:text-base">
//           Basic T-shirt and jeans? Now we're cooking. If you're all about styles
//           you can mix-and-match, scroll our Basics edit for basic hoodies and
//           joggers that'll...
//         </p>
//       </div>

//       {/* Navigation Menu */}
//       <nav className="border-t bg-white">
//         <div className="flex flex-wrap justify-center gap-6 px-4 py-4 md:gap-8">
//           {categories.map((category, index) => (
//             <button
//               key={index}
//               className="text-xs font-medium text-gray-800 transition-colors hover:text-gray-600 md:text-sm"
//               onClick={() => handleCategoryClick(category)}
//             >
//               {category}
//             </button>
//           ))}
//         </div>
//       </nav>
//       <HommeSpace />
//     </div>
//   );
// }
