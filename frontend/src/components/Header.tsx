import React, { useEffect, useRef, useState } from 'react';
import axiosInstance from '../lib/axiosInstance';
import toast from 'react-hot-toast';
import { Pen, Trash, X } from 'lucide-react';

interface User {
   Id: number | null;
   name: string;
   email: string;
}

interface UserInput {
   Id: number | null,
   name: string,
   email: string;
   password: string;
}

const Header = (): React.JSX.Element => {

   const [user, setUser] = useState<User[] | []>([]);
   const [input , setInput ] = useState<UserInput>({
      name: "",
      email: "",
      password: "",
      Id: null
   });
   const [loading, setLoading] = useState<boolean>(false);
   const [updating, setUpdating] = useState<boolean>(false);
   const [error, setError] = useState<string>('');
   const  ref = useRef<HTMLInputElement>(null);

   const fetchusers = async () => {
      try {
         setLoading(true);
         const { data } = await axiosInstance.get("/users/get");
         if(data.success){
            setUser(data.users);
            if(user.length > 0){
               toast.success("User fetched Successfully")
            }
         } else {
            toast.error(data.message)
         }
      } catch (error: unknown) {
         if(error instanceof Error){
            toast.error(error.message)
         } 
      } finally {
         setLoading(false);
      }
   }

   const updateUser =  (user: User) => {
      setUpdating(true);
      setInput({
         name: user.name,
         email: user.email,
         Id: user.Id,
         password: ""
      });
      ref.current && ref.current.focus();
   };


   const handleSubmit = async (e: React.FormEvent) => {
      e.preventDefault();
      try {
         if(updating){
            // call for update
            const { name, email, Id } = input;
            const { data } = await axiosInstance.patch(`/users/update/${Id}`, { name, email });
           if(data.success){
            toast.success(data.message);
           } else {
            toast.error(data.message)
           }
            setUpdating(false);
            setInput({
               name: "",
               email: "",
               password: "",
               Id: null
            })
           await fetchusers();
         } else {
            // call for creation
             const { name, email, password } = input;
             if(password.length < 6){
               setError("Password must be greater than 6");
               return;
             }
             setError("");
            const { data } = await axiosInstance.post(`/users/add`, { name, email, password });
            if(data.success){
               toast.success(data.message)
            } else {
               toast.error(data.message)
            }
               setInput({
                  name: "",
                  email: "",
                  password: "",
                  Id: null
               })
           await fetchusers();
         }
      } catch (error: unknown) {
         if(error instanceof Error){
            toast.error(error.message);
         }
      }
   }

   const deleteUser  = async (id: number) => {
      try {
         const { data } = await axiosInstance.delete(`/users/delete/${id}`);
         if(data.success){
            toast.success(data.message);
         } else {
            toast.error(data.message)
         }
         fetchusers();
      } catch (error: unknown) {
         if(error instanceof Error){
            toast.error(error.message);
         }
      }
   }

   const cancelUpdate = () => {
      setInput({
         name: "",
         email: "",
         password: "",
         Id: null
      })
      setUpdating(false);
   }


   useEffect(() => {
      fetchusers();
   },[]);


  return (
    <div className='min-h-screen p-4 flex flex-col'>
      <div className=' text-white space-y-5'>
         <form className='p-4 flex flex-row items-center gap-5' onSubmit={handleSubmit}>
            <input ref={ref} required value={input.name} onChange={(e) => setInput({...input, name: e.target.value})} type="text" placeholder='Enter name here...' className='outline-none px-6 py-2 rounded-xl text-white  border placeholder:text-white/40'/>
            <input required value={input.email} onChange={(e) => setInput({...input, email: e.target.value})} type="email" placeholder='Enter email here...' className='outline-none px-6 py-2 rounded-xl text-white  border placeholder:text-white/40'/>
            {!updating &&  <input required value={input.password} onChange={(e) => setInput({...input, password: e.target.value})} type="password" placeholder='Enter password here...' className='outline-none px-6 py-2 rounded-xl text-white  border placeholder:text-white/40'/>}
            {error && <h1 className='text-red-500 text-md'>{error}</h1>}
            <button type='submit' disabled={loading} className='px-6 py-2 bg-blue-500 rounded-lg cursor-pointer text-white'>{loading ? "Submitting" : "Submit" }</button>
            {updating &&
            (<button type='button' onClick={() => cancelUpdate()} className='bg-red-500/20 p-2 rounded-lg cursor-pointer'>
               <X size={18} className="text-red-500 "/>
            </button>)}
         </form>
        {user.length === 0 && <h1 className='text-center text-md  text-white'>No Users Found..</h1>} 
         <table className="w-full border-collapse">
         <thead>
            <tr className="border-b border-white/20 text-gray-400 text-left">
               <th className="p-3">ID</th>
               <th className="p-3">Name</th>
               <th className="p-3">Email</th>
               <th className="p-3 text-right">Actions</th>
            </tr>
         </thead>

         <tbody>
            {user.map((user) => (
               <tr
               key={user.Id}
               className="border-b border-white/10 hover:bg-white/5 transition"
               >
               <td className="p-3">{user.Id}</td>
               <td className="p-3 font-medium">{user.name}</td>
               <td className="p-3 text-gray-400">{user.email}</td>

               <td className="p-3">
                  <div className="flex justify-end gap-3">
                     <button  onClick={() => updateUser(user)}  className="p-2 rounded-lg bg-green-500/20 hover:bg-green-500/30 cursor-pointer" >
                     <Pen size={18} className="text-green-500" />
                     </button>
                     <button onClick={() => deleteUser(user.Id!)}  className="p-2 rounded-lg bg-red-500/20 hover:bg-red-500/30 cursor-pointer">
                     <Trash size={18} className="text-red-500" />
                     </button>
                  </div>
               </td>
               </tr>
            ))}
         </tbody>
         </table>
      </div>
    </div>
  );
}

export default Header;
