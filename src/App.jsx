

// import React, { useState } from 'react'

import { useState } from "react";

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

function App() {
  const [isDark , setIsDark] = useState(false);
  function setTheme(){
    setIsDark(!isDark);
  }
  return (
    <>
    <div style={{display:'flex',flexDirection:"column",height:'100vh'}}>
      <nav
        style={{
          display:'flex',
          backgroundColor: "#4F46E5",
          color: "white",
          padding: "15px",
          textAlign: "center",
          fontSize: "24px",
          fontWeight: "bold",
          borderRadius: "8px",
          margin: "10px",
          
          justifyContent:"space-between",
          gap:"50px",
          textAlign:"center"
        }}
      >
        My Website
        <button onClick={setTheme} style={{
          

        }}>
          {isDark?'Light Theme':'Dark Theme'}
        </button>
      </nav>

      <div
        style={{
          flex:'1',
          border:isDark? "2px solid #ddd":"2px solid #aa9f9f",
          borderRadius: "10px",
          padding: "30px",
          margin: "10px",
          textAlign: "center",
          backgroundColor: isDark?"black": "#F8FAFC",
          color:isDark? "#fff":"#000000"
        }}
      >
        <h1>Welcome to Homepage</h1>

        <p>Click the button below to continue.</p>

        <button
          onClick={() => alert("Welcome Anamika!")}
          style={{
            backgroundColor: "#4F46E5",
            borderRadius:"5px",
            color: "white",
            border: "none",
            padding: "10px 20px",
            fontSize: "16px",
            borderRadius: "6px",
            cursor: "pointer",
          }}
        >
          Click Here
        </button>
      </div>

      <footer
        style={{
          backgroundColor: "#333",
          color: "white",
          textAlign: "center",
          padding: "12px",
          margin: "10px",
          borderRadius: "8px"
        }}
      >
        © 2026 My Website
      </footer>
     </div> 
    </>
  );
}

export default App;