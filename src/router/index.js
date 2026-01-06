import { createWebHistory, createRouter } from "vue-router";

import Public from "@/views/layout/public.vue";
import Home from "@/views/Home.vue";
import About from "@/views/About.vue";
import Projects from "@/views/Projects.vue";
import Contact from "@/views/Contact.vue";
import NewProjects from "@/views/NewProject.vue";
import OngoingProjects from "@/views/OngoingProject.vue";
import CompletedProjects from "@/views/CompletedProject.vue";

const routes = [
  {
    path: "/",
    component: Public,
    children: [
      {
        path: "",
        name: "Home",
        component: Home,
      },
      {
        path: "/about",
        name: "About",
        component: About,   
      },
      {
        path: "/projects",
        name: "Projects",
        component: Projects,
      },
      { 
        path: "/newProjects",
        name: "NewProjects",
        component: NewProjects,
      },
      {
        path: "/ongoingProjects",
        name: "OngoingProjects",
        component: OngoingProjects,
      },
      {
        path: "/completedProjects",
        name: "CompletedProjects",
        component: CompletedProjects,
      },
      {
        path: "/contact",
        name: "Contact",
        component: Contact,
      },
    ],
  },
];

export const router = createRouter({
  history: createWebHistory(),
  routes,
});
export default router;
