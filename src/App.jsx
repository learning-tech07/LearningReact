

// import React, { useState } from 'react'

//import { useState } from "react";

// const App = () => {
//   const [isDarkMode , setIsDarkmode] = useState(false);
//   function toggleTheme(){
//     setIsDarkmode(!isDarkMode);
//   }

//   return (
//     <div style={{
//       padding:'50px',
//       height:'100vh',
//       backgroundColor: isDarkMode? '#333': '#fff',
//       color:isDarkMode? '#fff':'#333'

//     }}
//     >
//       <h1>{isDarkMode?"Dark Mode Active!":"Light Mode Active"}</h1>
//       <button onClick={toggleTheme} style={{padding:"10px 20px"}}>Toggle Theme</button>
//     </div>
//   )

// }

// export default App

// import React, { useState } from "react";

// function App() {
//   const [tasks, setTasks] = useState([
//     { id: 1, task: "Learn React", completed: false },
//     { id: 2, task: "Build a Homepage", completed: false },
//     { id: 3, task: "Toggle Theme", completed: false },
//     { id: 4, task: "Subscribe Button", completed: false },
//   ]);

//   function checkTask(id) {
//     setTasks(
//       tasks.map((task) =>
//         task.id === id
//           ? { ...task, completed: !task.completed }
//           : task
//       )
//     );
//   }

//   return (
//     <div>
//       <h1>Checklist</h1>

//       {tasks.map((task) => (
//         <div key={task.id}>
//           <input
//             type="checkbox"
//             checked={task.completed}
//             onChange={() => checkTask(task.id)}
//           />

//           <span
//             style={{
//               textDecoration: task.completed
//                 ? "line-through"
//                 : "none",
//             }}
//           >
//             {task.task}
//           </span>
//         </div>
//       ))}
//     </div>
//   );
// }

// export default App;

// import { useState } from "react";
// import { Routes, Route } from "react-router-dom";

// import Navbar from "./Components/navbar";
// import Home from "./pages/home";
// import About from "./pages/about";
// import Contact from "./pages/contact";


// function App() {
//   const [isDark, setIsDark] = useState(false);

//   function toggleTheme() {
//     setIsDark(!isDark);
//   }

//   return (
//     <div
//       style={{
//         display: "flex",
//         flexDirection: "column",
//         minHeight: "100vh",
//         backgroundColor: isDark ? "#000" : "#fff",
//         color: isDark ? "#fff" : "#000",
//       }}
//     >
//       <Navbar
//         isDark={isDark}
//         toggleTheme={toggleTheme}
//       />

//       <div style={{ flex: 1 }}>
//         <Routes>
//           <Route path="/" element={<Home />} />
//           <Route path="/about" element={<About />} />
//           <Route path="/contact" element={<Contact />} />
          

//         </Routes>
//       </div>

//       <footer
//         style={{
//           backgroundColor: "#333",
//           color: "white",
//           textAlign: "center",
//           padding: "12px",
//           margin: "10px",
//           borderRadius: "8px",
//         }}
//       >
//         © 2026 My Website
//       </footer>
//     </div>
//   );
// }

// export default App;

// import { useState } from "react";
// import { Routes, Route } from "react-router-dom";

// import Navbar from "./Components/navbar";
// import Home from "./pages/home";
// import About from "./pages/about";
// import Contact from "./pages/contact";
// import Dashboard from "./Components/dashboard";
// import VideoPlayer from "./Components/videoPlayer";

// function App() {
//   const [isDark, setIsDark] = useState(false);

//   function toggleTheme() {
//     setIsDark(!isDark);
//   }

//   return (
//     <div
//       style={{
//         display: "flex",
//         flexDirection: "column",
//         minHeight: "100vh",
//         backgroundColor: isDark ? "#000" : "#fff",
//         color: isDark ? "#fff" : "#000",
//       }}
//     >
//       <Navbar
//         isDark={isDark}
//         toggleTheme={toggleTheme}
//       />

//       <div style={{ flex: 1 }}>
//         <Routes>
//           <Route path="/" element={<Home />} />
//           <Route path="/about" element={<About />} />
//           <Route path="/contact" element={<Contact />} />
//           <Route path="/dashboard" element={<Dashboard />} />
//           <Route path="/video/:videoId" element={<VideoPlayer />} />
//         </Routes>
//       </div>

//       <footer
//         style={{
//           backgroundColor: "#333",
//           color: "white",
//           textAlign: "center",
//           padding: "12px",
//           margin: "10px",
//           borderRadius: "8px",
//         }}
//       >
//         © 2026 My Website
//       </footer>
//     </div>
//   );
// }

// export default App;

// import React, { useContext } from "react";
// import { Routes, Route } from "react-router-dom";

// import Navbar from "./Components/navbar";
// import Home from "./pages/home";
// import About from "./pages/about";
// import Contact from "./pages/contact";

// import { UserContext } from "./Context/UserContext";

// function App() {
//   const { user } = useContext(UserContext);

//   return (
//     <div
//       style={{
//         display: "flex",
//         flexDirection: "column",
//         minHeight: "100vh",
//         backgroundColor: user.darkTheme ? "#000" : "#fff",
//         color: user.darkTheme ? "#fff" : "#000",
//       }}
//     >
//       <Navbar />

//       <div style={{ flex: 1 }}>
//         <Routes>
//           <Route path="/" element={<Home />} />
//           <Route path="/about" element={<About />} />
//           <Route path="/contact" element={<Contact />} />
//         </Routes>
//       </div>

//       <footer
//         style={{
//           backgroundColor: "#333",
//           color: "white",
//           textAlign: "center",
//           padding: "12px",
//           margin: "10px",
//           borderRadius: "8px",
//         }}
//       >
//         © 2026 My Website
//       </footer>
//     </div>
//   );
// }

// export default App;


import HorrorPlayer from "./Components/horrorPlayer.jsx";

function App() {
  

  return(
      <HorrorPlayer/>
  )
}
export default App;