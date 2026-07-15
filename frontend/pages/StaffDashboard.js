Vue.component("staff-dashboard", {

    template: `

    <div>

        <navbar role="staff"></navbar>

        <div class="container mt-4">

            <!-- Heading -->

            <div class="text-center mb-5">

                <h1 class="text-success">

                    🧭 Trek Staff Dashboard

                </h1>

                <p class="text-muted">

                    Welcome,
                    {{ staff_name }}

                </p>

                <p class="text-muted">

                    Manage your assigned treks and participants.

                </p>

            </div>


            <!-- Dashboard Statistics -->

            <div class="row g-4">

                <div class="col-md-3">

                    <div class="card shadow border-0 text-center">

                        <div class="card-body">

                            <h1>🏔️</h1>

                            <h5>Assigned Treks</h5>

                            <h2 class="text-success">

                                {{ total_assigned_treks }}

                            </h2>

                        </div>

                    </div>

                </div>


                <div class="col-md-3">

                    <div class="card shadow border-0 text-center">

                        <div class="card-body">

                            <h1>🟢</h1>

                            <h5>Open Treks</h5>

                            <h2 class="text-success">

                                {{ open_treks }}

                            </h2>

                        </div>

                    </div>

                </div>


                <div class="col-md-3">

                    <div class="card shadow border-0 text-center">

                        <div class="card-body">

                            <h1>✅</h1>

                            <h5>Completed Treks</h5>

                            <h2 class="text-success">

                                {{ completed_treks }}

                            </h2>

                        </div>

                    </div>

                </div>


                <div class="col-md-3">

                    <div class="card shadow border-0 text-center">

                        <div class="card-body">

                            <h1>🥾</h1>

                            <h5>Registered Trekkers</h5>

                            <h2 class="text-success">

                                {{ total_registered_trekkers }}

                            </h2>

                        </div>

                    </div>

                </div>

            </div>


            <!-- Assigned Treks -->

            <div class="card shadow mt-5">

                <div class="card-header bg-success text-white">

                    <h5 class="mb-0">

                        Assigned Treks

                    </h5>

                </div>

                <div class="card-body table-responsive">

                    <table class="table table-hover align-middle">

                        <thead class="table-success">

                            <tr>

                                <th>ID</th>

                                <th>Name</th>

                                <th>Location</th>

                                <th>Difficulty</th>

                                <th>Registered</th>

                                <th>Available Slots</th>

                                <th>Status</th>

                                <th>Actions</th>

                            </tr>

                        </thead>

                        <tbody>

                            <tr
                                v-for="trek in treks"
                                :key="trek.id">

                                <td>

                                    {{ trek.id }}

                                </td>

                                <td>

                                    {{ trek.name }}

                                </td>

                                <td>

                                    {{ trek.location }}

                                </td>

                                <td>

                                    {{ trek.difficulty }}

                                </td>

                                <td>

                                    {{ trek.registered_users }}

                                </td>

                                <td>

                                    {{ trek.available_slots }}

                                </td>

                                <td>

                                    {{ trek.status }}

                                </td>

                                <td>

                                    <router-link
                                        :to="'/staff/view-trek/' + trek.id"
                                        class="btn btn-primary btn-sm me-2">

                                        View

                                    </router-link>

                                    <router-link
                                        :to="'/staff/participants/' + trek.id"
                                        class="btn btn-dark btn-sm">

                                        Participants

                                    </router-link>
                                    
                                    <router-link
                                        :to="'/staff/update-trek/' + trek.id"
                                        class="btn btn-warning btn-sm me-2">

                                        Update

                                    </router-link>

                                </td>

                            </tr>

                            <tr v-if="treks.length === 0">

                                <td colspan="8" class="text-center text-muted py-4">

                                    No assigned treks found.

                                </td>

                            </tr>

                        </tbody>

                    </table>

                </div>

            </div>

        </div>

    </div>

    `,

    data() {

        return {

            staff_name: "",

            total_assigned_treks: 0,

            open_treks: 0,

            completed_treks: 0,

            total_registered_trekkers: 0,

            treks: []

        }

    },

    mounted() {

        this.loadDashboard()

    },

    methods: {

        async loadDashboard() {

            try {

                const response = await window.api.staffDashboard()

                const data = await response.json()

                if (data.success) {

                    this.staff_name = data.staff_name

                    this.total_assigned_treks = data.total_assigned_treks

                    this.open_treks = data.open_treks

                    this.completed_treks = data.completed_treks

                    this.total_registered_trekkers = data.total_registered_trekkers

                    this.treks = data.treks

                }

                else {

                    alert(data.message)

                }

            }

            catch (error) {

                console.error(error)

                alert("Something went wrong.")

            }

        }

    }

})