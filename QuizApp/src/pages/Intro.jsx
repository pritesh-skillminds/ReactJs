// import React from "react";
// import { useNavigate } from "react-router-dom";

// Example images (replace with your own)
// import generalKnowledgeImg from "../assets/general.jpg";
// import sportsImg from "../assets/sports.jpg";
// import historyImg from "../assets/history.jpg";
// import scienceImg from "../assets/science.jpg";

// const categories = [
//   { id: "9", name: "General Knowledge", img: generalKnowledgeImg },
//   { id: "21", name: "Sports", img: sportsImg },
//   { id: "23", name: "History", img: historyImg },
//   { id: "17", name: "Science & Nature", img: scienceImg },
// ];

// export default function Intro() {
//   const navigate = useNavigate();

//   const handleCategoryClick = (categoryId) => {
//     navigate("/quiz", { state: { category: categoryId } });
//   };

//   return (
//     <div className="min-h-screen bg-gray-100 p-6 flex flex-col items-center">
//       <h1 className="text-5xl sm:text-6xl font-extrabold text-blue-700 mb-8 text-center animate-pulse">
//         🎮 Quiz Battle
//       </h1>
//       <p className="text-lg sm:text-xl text-gray-600 mb-10 text-center max-w-3xl">
//         Select a category and test your knowledge. Challenge yourself and see how much you know!
//       </p>

//       <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 w-full max-w-7xl">
//         {categories.map((cat) => (
//           <div
//             key={cat.id}
//             className="relative group rounded-3xl overflow-hidden shadow-lg cursor-pointer transform transition duration-500 hover:scale-105 hover:shadow-2xl"
//             onClick={() => handleCategoryClick(cat.id)}
//           >
//             <img
//               src={cat.img}
//               alt={cat.name}
//               className="w-full h-56 sm:h-64 object-cover"
//             />
//             {/* Gradient overlay */}
//             <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent opacity-30 group-hover:opacity-60 transition-opacity duration-300"></div>
//             {/* Hover content */}
//             <div className="absolute inset-0 flex flex-col items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500">
//               <h2 className="text-2xl sm:text-3xl font-bold text-white mb-3 transform transition-transform duration-300 group-hover:scale-110">
//                 {cat.name}
//               </h2>
//               <button className="px-6 py-2 bg-blue-600 rounded-lg text-white font-semibold hover:bg-blue-700 transition transform hover:scale-105 animate-bounce">
//                 Play Quiz
//               </button>
//             </div>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// }
