import {
  createRootRoute,
  createRoute,
  createRouter,
} from "@tanstack/react-router";

import MainLayout from "../layouts/MainLayouts";
import Home from "../pages/Home";
import Login from "../pages/Login";
import Courses from "../pages/Courses";
import CourseDetails from "../pages/CourseDetails";
import Profile from "../pages/Profile";
import Dashboard from "../pages/Dashboard";
import Bookmarks from "../pages/Bookmarks";
import Challenges from "../pages/Challenges";
import Settings from "../pages/Settings";
import NotFound from "../pages/NotFound";
const rootRoute = createRootRoute({
  component: MainLayout,
  notFoundComponent: NotFound,
});

const homeRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/",
  component: Home,
});

const loginRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/login",
  component: Login,
});

const courseRoute = createRoute({
  getParentRoute: function () {
    return rootRoute;
  },
  path: "/courses",
  component: Courses,
});

const courseDetailRoute=createRoute({
  getParentRoute:() => rootRoute,
  path: "/courses/$courseID",
  component: CourseDetails
});

const dashboardRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/dashboard",
  component: Dashboard,
});

const profileboard=createRoute({
  getParentRoute: ()=> rootRoute,
  path: "/profile",
  component: Profile
})

const bookmarks=createRoute({
  getParentRoute:function (){
    return rootRoute;
  },

  path: "/bookmarks",
  component: Bookmarks
})

const challengesRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/challenges",
  component: Challenges,
});

const settingsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/settings",
  component: Settings,
});

const routeTree = rootRoute.addChildren([homeRoute, loginRoute, courseRoute,courseDetailRoute,dashboardRoute,profileboard,bookmarks,challengesRoute,settingsRoute]);

const router = createRouter({
  routeTree,
});

export default router;
