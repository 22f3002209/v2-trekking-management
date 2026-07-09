Vue.component("admin-dashboard", {

    template: `

    <div>

        <!-- Navbar -->
        <navbar role="admin"></navbar>

        <div class="container mt-4">

            <div class="text-center mb-5">

                <h1 class="text-success">

                    🏔️ Admin Dashboard

                </h1>

                <p class="text-muted">

                    Trekking Management System Overview

                </p>

            </div>


            <!-- Dashboard Statistics -->

            <div class="row g-4">

                <div class="col-md-3">

                    <div class="card shadow border-0 text-center">

                        <div class="card-body">

                            <h1>🏔️</h1>

                            <h5>Total Treks</h5>

                            <h2 class="text-success">

                                {{ total_treks }}

                            </h2>

                        </div>

                    </div>

                </div>


                <div class="col-md-3">

                    <div class="card shadow border-0 text-center">

                        <div class="card-body">

                            <h1>🧭</h1>

                            <h5>Total Trek Staff</h5>

                            <h2 class="text-success">

                                {{ total_staff }}

                            </h2>

                        </div>

                    </div>

                </div>


                <div class="col-md-3">

                    <div class="card shadow border-0 text-center">

                        <div class="card-body">

                            <h1>🥾</h1>

                            <h5>Total Trekkers</h5>

                            <h2 class="text-success">

                                {{ total_users }}

                            </h2>

                        </div>

                    </div>

                </div>


                <div class="col-md-3">

                    <div class="card shadow border-0 text-center">

                        <div class="card-body">

                            <h1>📋</h1>

                            <h5>Total Bookings</h5>

                            <h2 class="text-success">

                                {{ total_bookings }}

                            </h2>

                        </div>

                    </div>

                </div>

            </div>


            <!-- Quick Actions -->

            <div class="row mt-5 g-4">

                <div class="col-md-3">

                    <router-link
                        to="/admin/treks"
                        class="btn btn-success w-100 py-3">

                        Manage Treks

                    </router-link>

                </div>


                <div class="col-md-3">

                    <router-link
                        to="/admin/staff"
                        class="btn btn-success w-100 py-3">

                        Manage Staff

                    </router-link>

                </div>


                <div class="col-md-3">

                    <router-link
                        to="/admin/users"
                        class="btn btn-success w-100 py-3">

                        Manage Users

                    </router-link>

                </div>


                <div class="col-md-3">

                    <router-link
                        to="/admin/bookings"
                        class="btn btn-success w-100 py-3">

                        View Bookings

                    </router-link>

                </div>

            </div>



            <div class="row justify-content-center mt-4 g-3">

                <div class="col-md-3">

                    <router-link
                        to="/admin/history"
                        class="btn btn-outline-success w-100 py-2">

                        📊 Trek History

                    </router-link>

                </div>

                <div class="col-md-3">

                    <router-link
                        to="/admin/reports"
                        class="btn btn-outline-success w-100 py-2">

                        📈 Reports & Statistics

                    </router-link>

                </div>

            </div>

        </div>

    </div>

    `,

    data() {

        return {

            total_treks: 0,

            total_staff: 0,

            total_users: 0,

            total_bookings: 0

        }

    },

    mounted() {

        this.loadDashboard()

    },

    methods: {

        async loadDashboard() {

            try {

                const response = await window.api.adminDashboard()

                const data = await response.json()

                if(data.success){

                    this.total_treks = data.total_treks

                    this.total_staff = data.total_staff

                    this.total_users = data.total_trekkers

                    this.total_bookings = data.total_bookings

                }

                else{

                    alert(data.message)

                }

            }

            catch(error){

                console.error(error)

                alert("Something went wrong.")

            }

        }

    }

})