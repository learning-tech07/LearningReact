// function App() {
//   return (
//     <>
//       <nav
//         style={{
//           backgroundColor: "#4F46E5",
//           color: "white",
//           padding: "15px",
//           textAlign: "center",
//           fontSize: "24px",
//           fontWeight: "bold",
//           borderRadius: "8px",
//           margin: "10px",
//         }}
//       >
//         My Website
//       </nav>

//       <div
//         style={{
//           border: "2px solid #ddd",
//           borderRadius: "10px",
//           padding: "30px",
//           margin: "10px",
//           textAlign: "center",
//           backgroundColor: "#F8FAFC",
//         }}
//       >
//         <h1>Welcome to Homepage</h1>

//         <p>Click the button below to continue.</p>

//         <button
//           onClick={() => alert("Welcome Anamika!")}
//           style={{
//             backgroundColor: "#4F46E5",
//             color: "white",
//             border: "none",
//             padding: "10px 20px",
//             fontSize: "16px",
//             borderRadius: "6px",
//             cursor: "pointer",
//           }}
//         >
//           Click Here
//         </button>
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
//     </>
//   );
// }

// export default App;

// import React, { useState } from 'react'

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

import React, { useState } from 'react'

const App = () => {
  const [isSubscribed , setIsSubscribed] = useState(false);
  function toggle(){
    setIsSubscribed(!isSubscribed);
  }

  return (
    <div style={{
      display:'flex',
        alignItems:'center',
        justifyContent:'center',
        height:'100vh'
    }}>
      <button onClick={toggle} style={{
        padding:"10px 20px",
        backgroundColor:isSubscribed?'grey':'red',
        color:"white",
        borderRadius:"5px",
        textAlign:'center',
        
      }}>
        {isSubscribed?<h1>Subscribed</h1>:<h1>Subscribe</h1>}
      </button>
    </div>
  )

}

export default App