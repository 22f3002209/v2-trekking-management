const routes = [

  // =================================================
  // Public Pages
  // =================================================

  { path: "/", component: Vue.component("home-page") },
  { path: "/admin-login", component: Vue.component("admin-login") },
  { path: "/staff-login", component: Vue.component("staff-login") },
  { path: "/trekker-login", component: Vue.component("trekker-login") },
  { path: "/register", component: Vue.component("register") },


  // =================================================
  // Admin Pages
  // =================================================

  { path: "/admin/dashboard", component: Vue.component("admin-dashboard") },

  { path: "/admin/treks", component: Vue.component("admin-treks") },
  { path: "/admin/add-trek", component: Vue.component("admin-add-trek") },
  { path: "/admin/edit-trek/:id", component: Vue.component("admin-edit-trek") },
  { path: "/admin/view-trek/:id", component: Vue.component("admin-view-trek") },

  { path: "/admin/staff", component: Vue.component("admin-staff") },
  { path: "/admin/add-staff", component: Vue.component("admin-add-staff") },
  { path: "/admin/edit-staff/:id", component: Vue.component("admin-edit-staff") },
  { path: "/admin/view-staff/:id", component: Vue.component("admin-view-staff") },

  { path: "/admin/users", component: Vue.component("admin-users") },
  { path: "/admin/view-user/:id", component: Vue.component("admin-view-user") },

  { path: "/admin/search", component: Vue.component("admin-search") },
  { path: "/admin/history", component: Vue.component("admin-history") },
  { path: "/admin/view-history/:id", component: Vue.component("admin-view-history") },

  { path: "/admin/bookings", component: Vue.component("admin-bookings") },
  { path: "/admin/view-booking/:id", component: Vue.component("admin-view-booking") },

  {path: "/admin/reports", component: Vue.component("admin-reports")},


  // =================================================
  // Staff Pages
  // =================================================

  { path: "/staff/dashboard", component: Vue.component("staff-dashboard") },

  { path: "/staff/view-trek/:id", component: Vue.component("staff-view-trek") },

  { path: "/staff/update-trek/:id", component: Vue.component("staff-update-trek") },

  { path: "/staff/participants/:id", component: Vue.component("staff-participants") },

  { path: "/staff/view-participant/:id", component: Vue.component("staff-view-participant") },

  { path:"/staff/history", component:Vue.component("staff-history") },


  // =================================================
  // Trekker Pages
  // =================================================

  { path: "/trekker/dashboard", component: Vue.component("trekker-dashboard") },

  { path: "/trekker/view-trek/:id", component: Vue.component("trekker-view-trek") },

  { path: "/trekker/search", component: Vue.component("trekker-search-treks") },

  { path: "/trekker/bookings", component: Vue.component("trekker-bookings") },

  { path: "/trekker/history", component: Vue.component("trekker-history") },

  { path: "/trekker/profile", component: Vue.component("trekker-profile") },


  // =================================================
  // Error Page
  // =================================================

  { path: "/access-denied", component: Vue.component("access-denied") },

  { path: "*", redirect: "/access-denied" }

]


window.router = new VueRouter({

  mode: "hash",

  routes

})


// =================================================
// Router Guard
// =================================================

window.router.beforeEach(async (to, from, next) => {

  // Public Pages
  const publicPages = [

    "/",
    "/admin-login",
    "/staff-login",
    "/trekker-login",
    "/register"

  ]

  if (publicPages.includes(to.path)) {
    return next()
  }

  try {

    const res = await window.api.getCurrentUser()
    const data = await res.json()

    // User not logged in
    if (!data.logged_in) {
      return next("/")
    }

    // Admin Routes
    if (to.path.startsWith("/admin") && data.role !== "admin") {
      return next("/access-denied")
    }

    // Staff Routes
    if (to.path.startsWith("/staff") && data.role !== "staff") {
      return next("/access-denied")
    }

    // Trekker Routes
    if (to.path.startsWith("/trekker") && data.role !== "trekker") {
      return next("/access-denied")
    }

    next()

  }

  catch (err) {

    console.error("Router Guard Error:", err)

    next("/")

  }

})