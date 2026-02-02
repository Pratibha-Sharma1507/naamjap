import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)




// import { useState } from "react";
// import "./App.css";

// function App() {
//   const [count, setCount] = useState(0);

//   const handleClick = () => {
//     setCount(count + 1);
//   };

//   const handleReset = () => {
//     setCount(0);
//   };

//   return (
//     <div className="container">
//       <h1>💖💖</h1>

//       <button className="btn" onClick={handleClick}>
//         Radha
//       </button>

//       <p className="count">
//         Radha naam jap count: <strong>{count}</strong>
//       </p>

//       {count > 0 && (
//         <div className="radha-list">
//           {Array.from({ length: count }).map((_, index) => (
//             <span key={index}>Radha </span>
//           ))}
//         </div>
//       )}

//       <button className="reset" onClick={handleReset}>
//         Reset
//       </button>
//     </div>
//   );
// }

// export default App;
