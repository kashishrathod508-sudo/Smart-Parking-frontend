import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Login from "../Pages/Login";
import Signup from "../Pages/Signup";
import ProtectedRoute from "../components/ProtectedRoute";
import AdminSidebar from "../Pages/admin/AdminSidebar";
import VehicleList  from "../Pages/user/VehicleList";
import VehicleDetail  from "../Pages/user/VehicleDetail";
import GetApiDemo from "../Pages/user/GetApiDemo";
import HomePage from "../Pages/user/HomePage"; 
import MainLayout from "../Layout/Mainlayout";
import Dashboard from "../Pages/user/Dashboard";
import ParkingSearch from "../Pages/user/ParkingSearch";
import ParkingDetail from "../Pages/user/ParkingDetail";
import SlotBooking from "../Pages/user/SlotBooking";
import MyBooking from "../Pages/user/MyBooking";
import UserProfile from "../Pages/user/UserProfile";
import UserManagement from "../Pages/admin/UserManagement"; 
import ManageParkingSlot from "../Pages/admin/ManageParkingSlot";
import BookingManagement from "../Pages/admin/BookingManagement";
import RevenueReport from "../Pages/admin/RevenueReport";
import Setting from "../Pages/admin/Setting";
import AdminDashboard from "../Pages/admin/AdminDashboard";
import ContactUs from "../Pages/user/ContactUs";
import AboutUs from "../Pages/user/AboutUs";
import ServicesPage from "../Pages/user/Services";



const router = createBrowserRouter([
    {path:"/",element:<Login/>},
    {path:"/Signup",element:<Signup/>},

    {path:"/home",
                element:(
        <ProtectedRoute allowedRoles={["User"]}>
            <MainLayout />
        </ProtectedRoute>
                ),
        
        children:[
            {index:true,element:<HomePage/>},
            {path:"VehicleList",element:<VehicleList/>},
            {path:"vehicleDetail",element:<VehicleDetail/>},
            {path:"GetApiDemo",element:<GetApiDemo/>},
            {path:"userdashboard",element:<Dashboard/>},
            {path:"ParkingSearch",element:<ParkingSearch/>},
            {path:"ParkingDetail",element:<ParkingDetail/>},
            {path:"SlotBooking",element:<SlotBooking/>},
            {path:"MyBooking",element:<MyBooking/>},
            {path:"UserProfile",element:<UserProfile/>},
            {path:"ContactUs",element:<ContactUs/>},
            {path:"AboutUs",element:<AboutUs/>},
            {path:"Services",element:<ServicesPage/>},
        
    

        ]
            

    },
    {path:"/admin",         
        element:(
        <ProtectedRoute allowedRoles={["Admin"]}>
            <AdminSidebar />
        </ProtectedRoute>
                ),

        children:[
                {index:true,element:<AdminDashboard/>},
             {path:"usermanagement",element:<UserManagement/>},
             {path:"manageparkinglot",element:<ManageParkingSlot/>},
             {path:"bookingmanagement",element:<BookingManagement/>},
             {path:"revenuereport",element:<RevenueReport/>},
             {path:"setting",element:<Setting/>},
             ]
    },

   




])

const AppRouter = ()=>{
    return <RouterProvider router={router}></RouterProvider>
    
}
export default AppRouter