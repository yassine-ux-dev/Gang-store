// import { Layout } from "lucide-react";
// import { Heart, ChevronRight, Plus } from "lucide-react";
// import { useLocation } from "react-router-dom";

// const Produit = () => {
//   const location = useLocation();
//   const product = location.state?.product;

//   if (!product) {
//     return <p>Produit non trouvé.</p>;
//   }
//   return (
//     <div className="flex flex-col min-h-screen">
//       <section className="flex flex-row items-center justify-center h-screen  w-full ">
//         <div className="h-full w-1/2 flex justify-center">
//           <img
//             src={product.image}
//             alt={product.name}
//             className="h-full object-cover"
//           />
//         </div>
//         <div className="h-full w-1/2 justify-center flex">
//           <div className="max-w-3xl w-[60%] px-4 py-8 mt-[80px]">
//             {/* Product Header */}
//             <div className="flex justify-between items-start mb-4">
//               <div>
//                 <div className="text-xs text-gray-500 mb-2">M81085</div>
//                 <h1 className="text-xl font-light mb-2">{product.name}</h1>
//                 <div className="text-lg">1 550,00€</div>
//               </div>
//             </div>
//             <div className="border-t border-gray-200">
//               <div className="flex justify-between items-center py-4 border-b border-gray-200">
//                 <span>Matière</span>
//                 <div className="flex items-center">
//                   <span className="mr-2">Toile Monogram</span>
//                   <ChevronRight className="w-5 h-5" />
//                 </div>
//               </div>
//               <div className="flex justify-between items-center py-4 border-b border-gray-200">
//                 <span>Taille</span>
//                 <div className="flex items-center">
//                   <span className="mr-2">{product.name}</span>
//                   <ChevronRight className="w-5 h-5" />
//                 </div>
//               </div>
//             </div>
//             <div className="flex justify-center items-center ">
//               <button className="flex bg-black justify-center items-center text-white rounded-[10px] py-4 px-6 w-[250px] mt-6 mb-8">
//                 Ajouter au panier
//               </button>
//             </div>
//             <p className="text-sm text-gray-600 mb-8">
//               Livraison le jour même ou dès le lendemain offerte selon la
//               disponibilité produit.
//             </p>
//             <div className="mb-8">
//               <p className="text-sm leading-relaxed text-gray-800">
//                 Idéal pour transporter les indispensables, ce sac Nano Speedy
//                 revisite le modèle éponyme emblématique de Louis Vuitton dans
//                 une version miniature en toile Monogram. Cette pièce
//               </p>
//               <button className="text-sm underline mt-2">Voir plus</button>
//             </div>
//             <div className="border-t border-gray-200">
//               <button className="w-full flex justify-between items-center py-4 border-b border-gray-200">
//                 <span>Durabilité</span>
//                 <Plus className="w-5 h-5" />
//               </button>
//               <button className="w-full flex justify-between items-center py-4 border-b border-gray-200">
//                 <span>Entretien du produit</span>
//                 <Plus className="w-5 h-5" />
//               </button>
//             </div>
//           </div>
//         </div>
//       </section>
//     </div>
//   );
// };

// export default Produit;
