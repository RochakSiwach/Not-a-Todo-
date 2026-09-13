import React from "react";
import Navbar from "./components/Navabar/Navbar";
import { Outlet } from "react-router-dom";
import './App.css'

const App = () => {
  return (
    <div>
      <Outlet />
      <Navbar />
    </div>
  );
};

export default App;






// import "./App.css";

// const innerObjects = [
//   { id: 1, emoji: "✏️", name: "Pencil", position: "top" },
//   { id: 2, emoji: "📄", name: "Paper", position: "right" },
//   { id: 3, emoji: "📓", name: "Notebook", position: "bottom" },
//   { id: 4, emoji: "🖊️", name: "Pen", position: "left" },
// ];

// const outerObjects = [
//   { id: 5, emoji: "📕", name: "Book", position: "top" },
//   { id: 6, emoji: "📝", name: "Sticky Note", position: "right" },
//   { id: 7, emoji: "📚", name: "Notes", position: "bottom" },
//   { id: 8, emoji: "☕", name: "Coffee", position: "left" },
// ];

// function OrbitObject({ object }) {
//   return (
//     <div className={`orbit-object ${object.position}`}>
//       <div className="object-content">
//         <span className="object-icon">{object.emoji}</span>
//         <span className="object-name">{object.name}</span>
//       </div>
//     </div>
//   );
// }

// function App() {
//   return (
//     <main className="space">

//       {/* Background */}
//       <div className="stars"></div>

//       {/* Outer Orbit */}
//       <div className="orbit orbit-outer">
//         {outerObjects.map((object) => (
//           <OrbitObject
//             key={object.id}
//             object={object}
//           />
//         ))}
//       </div>

//       {/* Inner Orbit */}
//       <div className="orbit orbit-inner">
//         {innerObjects.map((object) => (
//           <OrbitObject
//             key={object.id}
//             object={object}
//           />
//         ))}
//       </div>

//       {/* Center */}
//       <div className="center">
//         <div className="center-glow"></div>

//         <div className="center-content">
//           <span className="center-small">
//             WELCOME TO
//           </span>

//           <h1>
//             NOT A TODO
//           </h1>

//           <p>
//             Your space. Your thoughts. Your work.
//           </p>
//         </div>
//       </div>

//     </main>
//   );
// }

// export default App;
