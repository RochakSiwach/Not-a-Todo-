import React, { useEffect } from 'react';
import { toast } from "react-toastify";


const Logout = () => {

    useEffect(()=>{

        const controller = new AbortController();
        async function handleLogout() {

            try {

                const response = await fetch("http://localhost:3000/api/auth/logout",{
                    method: "POST",
                    signal : controller.signal,
                    credentials : 'include'
                })

                if(!response.ok){
                    throw new Error(`HTTP ERROR ${response.status}`)
                }

                toast.success("Logout successful!");
                navigate("/login", { replace: true });
                
                
            } catch (error) {
                toast.error("Failed to Logout")
            }

                handleLogout();

            return ()=>{
                controller.abort()
            }

        }

    },[])

  return (
    <div>Logout..</div>
  )
}

export default Logout