import Card from './components/Card';
import Navbar from './components/Navbar';
import { useState } from 'react';
import { Routes ,Route } from 'react-router-dom';
import Home from './Pages/home';
import About from './Pages/about';


const App = () => {

  const [users, setusers] = useState( [
    {
        empId: "EMP001",
        name: "Rahul Sharma",
        experience: "5 Years",
        salary: 55000,
        status: "Active",
        image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e"
    },
    {
        empId: "EMP002",
        name: "Priya Verma",
        experience: "3 Years",
        salary: 42000,
        status: "Active",
        image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330"
    },
    {
        empId: "EMP003",
        name: "Aman Gupta",
        experience: "7 Years",
        salary: 75000,
        status: "Active",
        image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d"
    },
    {
        empId: "EMP004",
        name: "Sneha Patel",
        experience: "2 Years",
        salary: 35000,
        status: "Active",
        image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb"
    },
    {
        empId: "EMP005",
        name: "Rohit Singh",
        experience: "4 Years",
        salary: 48000,
        status: "Inactive",
        image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d"
    },
    {
        empId: "EMP006",
        name: "Anjali Mehta",
        experience: "6 Years",
        salary: 65000,
        status: "Active",
        image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2"
    },
    {
        empId: "EMP007",
        name: "Vikas Yadav",
        experience: "1 Year",
        salary: 28000,
        status: "Active",
        image: "https://images.unsplash.com/photo-1507591064344-4c6ce005b128"
    },
    {
        empId: "EMP008",
        name: "Neha Joshi",
        experience: "8 Years",
        salary: 85000,
        status: "Active",
        image: "https://images.unsplash.com/photo-1551836022-d5d88e9218df"
    },
    {
        empId: "EMP009",
        name: "Arjun Malhotra",
        experience: "5 Years",
        salary: 60000,
        status: "Inactive",
        image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7"
    },
    {
        empId: "EMP010",
        name: "Kavya Nair",
        experience: "3 Years",
        salary: 40000,
        status: "Active",
        image: "https://images.unsplash.com/photo-1488426862026-3ee34a7d66df"
    },
    {
        empId: "EMP011",
        name: "Karan Malhotra",
        experience: "9 Years",
        salary: 95000,
        status: "Active",
        image: "https://images.unsplash.com/photo-1517841905240-472988babdf9"
    },
    {
        empId: "EMP012",
        name: "Pooja Sharma",
        experience: "2 Years",
        salary: 32000,
        status: "Active",
        image: "https://images.unsplash.com/photo-1531123897727-8f129e1688ce"
    },
    {
        empId: "EMP013",
        name: "Aditya Rao",
        experience: "4 Years",
        salary: 52000,
        status: "Active",
        image: "https://images.unsplash.com/photo-1463453091185-61582044d556"
    },
    {
        empId: "EMP014",
        name: "Riya Kapoor",
        experience: "6 Years",
        salary: 70000,
        status: "Inactive",
        image: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1"
    },
    {
        empId: "EMP015",
        name: "Sahil Khan",
        experience: "3 Years",
        salary: 45000,
        status: "Active",
        image: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde"
    },
    {
        empId: "EMP016",
        name: "Ishita Roy",
        experience: "5 Years",
        salary: 58000,
        status: "Active",
        image: "https://images.unsplash.com/photo-1548142813-c348350df52b"
    },
    {
        empId: "EMP017",
        name: "Manish Tiwari",
        experience: "10 Years",
        salary: 110000,
        status: "Active",
        image: "https://images.unsplash.com/photo-1519345182560-3f2917c472ef"
    },
    {
        empId: "EMP018",
        name: "Simran Kaur",
        experience: "1 Year",
        salary: 25000,
        status: "Inactive",
        image: "https://images.unsplash.com/photo-1534751516642-a1af1ef26a56"
    },
    {
        empId: "EMP019",
        name: "Varun Desai",
        experience: "7 Years",
        salary: 80000,
        status: "Active",
        image: "https://images.unsplash.com/photo-1504257432389-52343af06ae3"
    },
    {
        empId: "EMP020",
        name: "Meera Iyer",
        experience: "4 Years",
        salary: 50000,
        status: "Active",
        image: "https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91"
    } 
]);

  const toggleStatus = (id) => {
    setusers((usersData) => {
      return usersData.map((user) => {
        if (user.empId === id) {
          return {
            ...user,
            status: user.status === "Active" ? "Inactive" : "Active"
          };
        }

        return user;
      });
    });
  };
  return (
    <div className='cards min-h-screen w-full bg-white  flex gap-2.5 flex-wrap'>
      <Navbar/>
    
     <Routes>
      <Route path='/' element={<Home/>}/>
      <Route path='/about' element={<About/>}/>
      <Route path='/card' element={<Card users={users} toggleStatus={toggleStatus}/>}/>
     </Routes>
      

    </div>
  );
};

export default App;