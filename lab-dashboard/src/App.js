import * as React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import MiniDrawer from './labdashboard';
import LabRegistrationForm from './pages/Profile';
import 'bootstrap/dist/css/bootstrap.min.css';

import Equipment from './pages/Equipment';
import Labbooking from './pages/Labbooking';
import Dashboard from './pages/Dashboard';
import Collaboration from './pages/Collaboration';

function App() {
  return (
      <Routes>
        <Route path="/" element={<MiniDrawer />}>
          <Route index element={<Dashboard />} />
          <Route path="profile" element={<LabRegistrationForm />} />
          <Route path="equipment" element={<Equipment />} />
          <Route path="labbooking" element={<Labbooking />} />
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="collaboration" element={<Collaboration />} />
        </Route>
      </Routes>
  );
}

export default App;



// // App.js
// import * as React from 'react';
// import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
// import MiniDrawer from './labdashboard';
// import LabRegistrationForm from './pages/Profile';
// import 'bootstrap/dist/css/bootstrap.min.css';

// import Equipment from './pages/Equipment';
// import Labbooking from './pages/Labbooking';
// import Dashboard from './pages/Dashboard';
// import Collaboration from './pages/Collaboration';


// function App() {
//   return (
//     <Router>
//       <Routes>
//         <Route path="/" element={<MiniDrawer />}>
//           <Route index element={<Dashboard/>} />
//           <Route path="profile" element={< LabRegistrationForm />} />
//           <Route path="equipment" element={<Equipment />} />
//           <Route path="labbooking" element={<Labbooking />} />
//           <Route path="dashboard" element={<Dashboard />} />
//           <Route path="collaboration" element={<Collaboration />} />
//         </Route>
//       </Routes>
//     </Router>
//   );
// }

// export default App;