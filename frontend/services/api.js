window.api = {

    // =================================================
    // Authentication
    // =================================================

    login(userData) {

        return fetch("/login", {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify(userData)

        })

    },


    register(userData) {

        return fetch("/register", {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify(userData)

        })

    },


    logout() {

        return fetch("/logout", {

            method: "POST"

        })

    },


    getCurrentUser() {

        return fetch("/api/me")

    },


    // =================================================
    // Admin
    // =================================================

    adminDashboard() {

        return fetch("/admin/dashboard")

    },

    search(keyword) {

        return fetch(

            `/admin/search?keyword=${encodeURIComponent(keyword)}`

        )

    },

    // =================================================
    // Trek Management
    // =================================================

    getAllTreks() {

        return fetch("/admin/treks")

    },

    addTrek(data) {

        return fetch("/admin/add_trek", {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify(data)

        })

    },

    adminviewTrek(id) {

        return fetch(`/admin/trek/${id}`)

    },

    editTrek(id, data) {

        return fetch(`/admin/edit_trek/${id}`, {

            method: "PUT",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify(data)

        })

    },

    deleteTrek(id) {

        return fetch(`/admin/delete_trek/${id}`, {

            method: "DELETE"

        })

    },

    // =================================================
    // Staff Management
    // =================================================

    getAllStaff() {

        return fetch("/admin/staff")

    },

    addStaff(data) {

        return fetch("/admin/add_staff", {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify(data)

        })

    },

    viewStaff(id) {

        return fetch(`/admin/staff/${id}`)

    },

    editStaff(id, data) {

        return fetch(`/admin/edit_staff/${id}`, {

            method: "PUT",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify(data)

        })

    },

    toggleStaffStatus(id) {

        return fetch(`/admin/toggle_staff_status/${id}`, {

            method: "PATCH"

        })

    },

    // =================================================
    // User Management
    // =================================================

    getAllUsers() {

        return fetch("/admin/users")

    },

    viewUser(id) {

        return fetch(`/admin/user/${id}`)

    },

    toggleUserStatus(id) {

        return fetch(`/admin/toggle_user_status/${id}`, {

            method: "PATCH"

        })

    },

    // =================================================
    // Booking Management
    // =================================================

    getAllBookings() {

        return fetch("/admin/bookings")

    },

    viewBooking(id) {

        return fetch(`/admin/booking/${id}`)

    },

    // =================================================
    // Trek History
    // =================================================

    getHistory() {

        return fetch("/admin/history")

    },

    viewHistory(id) {

        return fetch(`/admin/history/${id}`)

    },

    // =================================================
    // Reports
    // =================================================

    getReports() {

        return fetch("/admin/reports")

    },

    // =================================================
    // Staff
    // =================================================

    staffDashboard() {

        return fetch("/staff/dashboard")

    },

    viewAssignedTrek(id) {

        return fetch(`/staff/trek/${id}`)

    },

    updateAssignedTrek(id, data) {

        return fetch(`/staff/update_trek/${id}`, {

            method: "PUT",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify(data)

        })

    },

    getParticipants(id) {

        return fetch(`/staff/participants/${id}`)

    },

    viewParticipant(id) {

        return fetch(`/staff/participant/${id}`)

    },

    getStaffHistory(){

        return fetch("/staff/history")

    },

    // =================================================
    // Trekker
    // =================================================

    trekkerDashboard() {

        return fetch("/trekker/dashboard")

    },

    searchTreks(location = "", difficulty = "", duration = "") {

        const params = new URLSearchParams()

        if (location)
            params.append("location", location)

        if (difficulty)
            params.append("difficulty", difficulty)

        if (duration)
            params.append("duration", duration)

        return fetch(`/trekker/search?${params.toString()}`)

    },

    trekkerviewTrek(id) {

        return fetch(`/trekker/trek/${id}`)

    },

    bookTrek(id) {

        return fetch(`/trekker/book_trek/${id}`, {

            method: "POST"

        })

    },

    myBookings() {

        return fetch("/trekker/bookings")

    },

    cancelBooking(id) {

        return fetch(`/trekker/cancel_booking/${id}`, {

            method: "PATCH"

        })

    },

    trekkingHistory() {

        return fetch("/trekker/history")

    },

    getProfile() {

        return fetch("/trekker/profile")

    },

    updateProfile(data) {

        return fetch("/trekker/profile", {

            method: "PUT",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify(data)

        })

    },

    exportHistory(){

        return fetch("/trekker/export",{

            method:"POST"

        })

    }

}