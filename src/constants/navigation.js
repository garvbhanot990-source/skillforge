 import {
    House,
    BookOpen,
    LayoutDashboard,
    Bookmark,
    User,
    Settings,
    Code,
    LogIn
 } from "lucide-react";
 
 const navigationItems=[
    {
    id:1,
    label:"Home",
    path: "/",
    icon: House
},
{
    id:2,
    label:'Courses',
    path: "/courses",
    icon:BookOpen
},

{
    id:3,
    label:"Dashboard",
    path:"/dashboard",
    icon:LayoutDashboard
},

{
    id:4,
    label:"Bookmarks",
    path: "/bookmarks",
    icon:Bookmark
},

{
    id:5,
    label:"Profile",
    path:"/profile",
    icon:User
},

{
    id:6,
    label: "Settings",
    path: "/settings",
    icon:Settings
},

{
    id:7,
    label: "Log-in",
    path: "/login",
    icon:LogIn
},

{
    id:8,
    label: "Challenges",
    path: "/challenges",
    icon:Code
}
]

export default navigationItems;