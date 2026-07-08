// import React from "react";
// import { Link } from "react-router-dom";

// const DashBoard = () => {

//   const horrorvideos = [
//     {
//       id: "haunted-mansion",
//       tittle: "The Ghost of Bhangarh",
//       views: "1.2M",
//     },
//     {
//       id: "cursed-doll",
//       tittle: "Annabella Return",
//       views: "1.2M",
//     },
//     {
//       id: "dark-web-reality",
//       tittle: "I found a weird USB drive..........",
//       views: "1.2M",
//     },
//   ];

//   return (
//     <div>

//       <h1>Creator Studio Analytics</h1>

//       <div>
//         <div>
//           <h3>Total Subscribers</h3>
//           <h2>15,240</h2>
//         </div>
//       </div>

//       <div>
//         {horrorvideos.map((videos) => (
//           <div
//             key={videos.id}
//             style={{
//               border: "1px solid gray",
//               padding: "15px",
//               margin: "10px 0",
//               borderRadius: "8px",
//             }}
//           >
//             <div>
//               <h3>{videos.tittle}</h3>
//               <p>{videos.views}</p>
//             </div>

//             <Link to={`/video/${videos.id}`}>
//               Watch
//             </Link>

//           </div>
//         ))}
//       </div>

//     </div>
//   );
// };

// export default DashBoard;


import React, {useContext} from "react";
import { UserContext } from "../context/userContext";

const Dashboard =()=>{
    const {user,toggleTheme}= useContext(UserContext)
    


 return (
    <div style={{
        backgroundColor:user.darktheme?"#222":"#fff",
        color:user.darktheme?"#fff":"#222",
        minHeight:"100vh"

    }}>
        <h1>Welcomeback {user.name}</h1>
        <h2>Membership: {user.isProMember}</h2>
        <button onClick={toggleTheme}>Toggle Theme</button>
    </div>
 )
}