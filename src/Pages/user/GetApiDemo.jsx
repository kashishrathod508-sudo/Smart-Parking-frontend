import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { toast } from 'react-toastify'

const GetApiDemo = () => {
  const [user, setuser] = useState([])

  const getuser = async () => {
    try {
      const res = await axios.get("https://node5.onrender.com/user/user/")
      console.log("response...", res);
      setuser(res.data.data)
    } catch (error) { 
      console.error(error);
    }
  }
   const deleteUser =async(id)=>{
        //alert("delete user called..."+id)
        ///url =de5.onrender.com/user/user/12345678o9p

        const res = await axios.delete(`https://node5.onrender.com/user/user/${id}`)
        console.log(res)
        if(res.status==204){
            toast.success("User deleted successfully")
            getUsers()
            
        }

   }
  

  useEffect(() => {
    getuser()
  }, [])

  return (
    <div className="max-w-7xl mx-auto px-6 py-10">
      <div className="bg-white shadow-md rounded-lg overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full text-sm text-left">

            <thead className="bg-gray-100 text-gray-600 uppercase text-xs">
              <tr>
                <th className="px-6 py-3">ID</th>
                <th className="px-6 py-3">Name</th>
                <th className="px-6 py-3">Email</th>
                <th className="px-6 py-3">Actions</th>
              </tr>
            </thead>
<tbody>
                {user.map((user)=>(
                    <tr key={user._id}>
                        <td>{user._id}</td>
                        <td>{user.name}</td>
                        <td>{user.email}</td>
                        <td>
                            <button onClick={()=>{deleteUser(user._id)}} className='text-red-500 cursor-pointer font-bold'>DELETE</button>
                        </td>
                    </tr>
                ))}

            </tbody>
           

          </table>
        </div>
      </div>
    </div>
  )
}

export default GetApiDemo;