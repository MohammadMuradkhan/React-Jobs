// import React from 'react'

// const App = () => {
//   const name = 'john';
//   const names = ['Brad', 'Mary', 'Joe', 'Sara'];
//   const loggedIn = true;
//   const styles = {
//     color : 'red',
//     fontSize : '55px',
//   };
//   return (
//     <>
//       <div classNameName='text-5xl'>App</div>
//       <p style = {styles}>Hello {name}</p>
//       <ul>
//         {names.map((name,index) => (
//           <li key={index}>{ name}</li>
//         ))}
//       </ul>
//       {loggedIn?<h1>Hello Member</h1> : <h1>Hello Guest</h1>}
//     </>
//   )
// }

// export default App
import {
  Route,
  createBrowserRouter,
  createRoutesFromElements,
  RouterProvider,
} from "react-router-dom";
import React from "react";

import MainLayout from './layouts/MainLayout';
import HomePage from "./pages/HomePage";
import JobsPage from "./pages/JobsPage";
import NotFoundPage from "./pages/NotFoundPage";
import JobPage,{jobLoader} from './pages/JobPage';
import AddJobPage from "./pages/AddJobPage";
import EditJobPage from "./pages/EditJobPage";


const App = () => {
  // Add New Job
  const addJob = async (newJob) =>{
    // console.log(newJob);
    const res = await fetch('/api/jobs',{
      method : 'POST',
      headers: {
        'Content_Type': 'application/json'
      },
      body: JSON.stringify(newJob),
    });
    return;
  };

  // Delete Job
  const deleteJob = async (id) => {
    // console.log('delete', id);
    const res = await fetch(`/api/jobs/${id}`,{
      method : 'DELETE',
    });
    return;
  };

  // Update Job
  const updateJob = async (job) => {
    const res = await fetch(`/api/jobs/${job.id}`,{
      method : 'PUT',
      headers: {
        'Content_Type': 'application/json'
      },
      body: JSON.stringify(job),
    });
    return;
  }
   
  const router = createBrowserRouter(
    createRoutesFromElements(
    <Route path='/' element={<MainLayout />}>
      <Route index element={<HomePage />} />
      <Route path='/jobs' element= {<JobsPage />} />
      <Route path='/add-job' element= {<AddJobPage addJobSubmit={addJob}/>} />
      <Route path='/edit-job/:id' element= {<EditJobPage updateJobSubmit={updateJob}/>} loader={jobLoader}/>
      <Route path='/jobs/:id' element= {<JobPage deleteJob = {deleteJob }/>} loader={jobLoader}/>
      <Route path='*' element= {<NotFoundPage />} />
    </Route>
  )
);
  return <RouterProvider router={router} />;
};

export default App;
