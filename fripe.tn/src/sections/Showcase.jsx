// import { useNavigate } from "react-router-dom";
// import M1 from "../assets/images/M1.jpg";
// import M2 from "../assets/images/M2.jpg";
// import M3 from "../assets/images/M3.jpg";
// import M4 from "../assets/images/M4.jpg";
// import W1 from "../assets/images/W1.jpg";
// import W2 from "../assets/images/W2.jpg";
// import W3 from "../assets/images/W3.jpg";
// import W4 from "../assets/images/W4.jpg";

// function Showcase({ title, navigateTo, brands }) {
//   const navigate = useNavigate();

//   return (
//     <div className="w-full justify-center items-center bg-white">
//       {/* Header */}
//       <div className="text-center mb-12">
//         <button
//           onClick={() => navigate(navigateTo)}
//           className="px-8 py-3 text-sm font-medium tracking-wider uppercase border-2 border-black hover:bg-black hover:text-white transition-colors duration-300"
//         >
//           {title}
//         </button>
//       </div>

//       {/* Brand Grid */}
//       <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-0">
//         {brands.map((brand, index) => (
//           <div
//             key={index}
//             className={`relative aspect-[3/4] ${brand.bgColor} overflow-hidden group cursor-pointer`}
//           >
//             {/* Background Image */}
//             <div className="absolute inset-0">
//               <img
//                 src={brand.image}
//                 alt={`${brand.name || "brand"} model`}
//                 className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
//               />
//             </div>

//             {/* Brand Logo Overlay (optional) */}
//             {brand.name && (
//               <div className="absolute inset-0 flex items-center justify-center">
//                 <div className="text-center">
//                   {brand.name === "adidas" && (
//                     <div className="text-white">
//                       <h3 className="text-2xl font-bold lowercase">
//                         {brand.name}
//                       </h3>
//                     </div>
//                   )}
//                   {brand.name === "new balance" && (
//                     <div className="text-white">
//                       <h3 className="text-4xl font-bold mb-2">NB</h3>
//                       <p className="text-lg lowercase tracking-wide">
//                         {brand.name}
//                       </p>
//                     </div>
//                   )}
//                   {brand.name === "ASOS design" && (
//                     <div className="text-black">
//                       <h3 className="text-3xl font-bold">
//                         <span className="bg-black text-white px-2 py-1 rounded">
//                           ASOS
//                         </span>{" "}
//                         <span className="bg-black text-white px-2 py-1 rounded ml-2">
//                           design
//                         </span>
//                       </h3>
//                     </div>
//                   )}
//                   {brand.name === "TOPMAN" && (
//                     <div className="text-black">
//                       <h3 className="text-4xl font-bold tracking-wider">
//                         {brand.name}
//                       </h3>
//                     </div>
//                   )}
//                 </div>
//               </div>
//             )}

//             {/* Hover Overlay */}
//             <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// }

// // Reusable brand arrays
// const menBrands = [
//   { image: M1, bgColor: "bg-gray-100" },
//   { image: M2, bgColor: "bg-gray-200" },
//   { image: M3, bgColor: "bg-gray-100" },
//   { image: M4, bgColor: "bg-gray-200" },
// ];

// const womenBrands = [
//   { image: W1, bgColor: "bg-gray-100" },
//   { image: W2, bgColor: "bg-gray-200" },
//   { image: W3, bgColor: "bg-gray-100" },
//   { image: W4, bgColor: "bg-gray-200" },
// ];

// // Exported Components
// export function MenShowcase() {
//   return <Showcase title="SHOP MEN" navigateTo="/MenZone" brands={menBrands} />;
// }

// export function WomenShowcase() {
//   return (
//     <Showcase title="SHOP WOMEN" navigateTo="/WomenZone" brands={womenBrands} />
//   );
// }
