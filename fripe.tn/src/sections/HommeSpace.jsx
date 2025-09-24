// import { Link, useParams } from "react-router-dom";
// import { useGetProductsQuery } from "../api/productApiSice";
// import Loader from "../components/LoadingSpinner";
// import Message from "../components/Message";
// import Product from "../../Product/product";

// const HommeSpace = () => {
//   const { keyword } = useParams();
//   const { data, isLoading, isError } = useGetProductsQuery({ keyword });

//   return (
//     <div className="min-h-screen">
//       {isLoading ? (
//         <div className="flex justify-center items-center h-[60vh]">
//           <Loader />
//         </div>
//       ) : isError ? (
//         <div className="flex justify-center items-center h-[60vh]">
//           <Message variant="danger">
//             {isError?.data?.message ||
//               isError.error ||
//               "Error loading products"}
//           </Message>
//         </div>
//       ) : (
//         <>
//           <div className="flex flex-col md:flex-row justify-between items-center px-4 md:px-20 py-10">
//             <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 md:mb-0">
//               {keyword ? `Results for "${keyword}"` : "Special Products"}
//             </h1>
//             <Link
//               to="/shop"
//               className="bg-pink-600 hover:bg-pink-700 text-white font-bold rounded-full py-2 px-6 md:px-10 transition-colors duration-300"
//             >
//               Shop All
//             </Link>
//           </div>

//           {data?.products?.length > 0 ? (
//             <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8 px-4 md:px-8 pb-16">
//               {data.products
//                 .filter(
//                   (product, index, self) =>
//                     index === self.findIndex((p) => p._id === product._id)
//                 )
//                 .map((product) => (
//                   <Product key={product._id} product={product} />
//                 ))}
//             </div>
//           ) : (
//             <div className="flex justify-center items-center h-[40vh]">
//               <Message variant="info">No products found</Message>
//             </div>
//           )}
//         </>
//       )}
//     </div>
//   );
// };

// export default HommeSpace;
