import { useState } from "react";
import { useUser } from "../hooks/useUser";
import { Link } from "@tanstack/react-router"
import Button from "../components/ui/Button";

function Profile(){
    const {user,updateduser}=useUser();
    const [isEditing,setisEditing]=useState(false);
    const [formData,setformData]=useState({
        name:"",
        email: ""
    })

    function handleEdit(){
        setformData({
            name:user.name,
            email:user.email
        })

        setisEditing(true);
    }

    function handlechange(params) {
        const {name,value}=params.target;
        setformData(previous=>({
            ...previous, [name]: value
        }))
        
    }

    function handleSave(e){
        e.preventDefault();
        if(!formData.name.trim() || !formData.email.trim()){
            alert("Please fill all the fields")
            return
        }

        updateduser({
            name:formData.name.trim(),
            email: formData.email.trim()
        })

        setisEditing(false);
    }

    if(!user){
        return(
            <main className="profile-page">
                <h1 className="main-profile-content">Please Log in first</h1>
                <Link to="/login">Go to Login</Link>
            </main>
        )
    }

    return(
        <main className="profile-page">
            <h1 className="null-profile-user">My Profile</h1>

            <section className="profile-card">
                <div className="profile-avatar">{user.name.charAt(0)}</div>

                {isEditing ? (
                    <form className="profile-form" onSubmit={handleSave}>
                        <label className="profile-label" htmlFor="name">Name</label>
                        <input className="profile-input" id="name" name="name" type="text" value={formData.name} onChange={handlechange} />

                        <label className="profile-label" htmlFor="email">Email</label>
                        <input className="profile-input" id="email" name="email" type="email" value={formData.email} onChange={handlechange} />

                        <div className="profile-actions">
                            <Button type="submit">Save</Button>
                            <Button onClick={()=> setisEditing(false)} backgroundColor="#6b7280">Cancel</Button>
                        </div>
                    </form>
                ) : (
                    <div className="profile-info">
                        <h2 className="null-user-data">{user.name}</h2>
                        <p className="user-profile-email">{user.email}</p>
                        <Button onClick={handleEdit}>Edit Profile</Button>
                    </div>
                )}
            </section>
        </main>
    )
}

export default Profile;