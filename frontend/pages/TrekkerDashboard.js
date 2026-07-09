Vue.component("trekker-dashboard", {

    template: `

    <div>

        <navbar role="trekker"></navbar>

        <div class="container mt-4">

            <!-- Heading -->

            <div class="text-center mb-5">

                <h1 class="text-success">

                    🥾 Trekker Dashboard

                </h1>

                <p class="text-muted">

                    Welcome,
                    {{ trekker_name }}

                </p>

                <p class="text-muted">

                    Discover and book your next trekking adventure.

                </p>

            </div>


            <!-- Statistics -->

            <div class="row g-4">

                <div class="col-md-4">

                    <div class="card shadow border-0 text-center">

                        <div class="card-body">

                            <h1>🏔️</h1>

                            <h5>Available Treks</h5>

                            <h2 class="text-success">

                                {{ treks.length }}

                            </h2>

                        </div>

                    </div>

                </div>

                <div class="col-md-4">

                    <div class="card shadow border-0 text-center">

                        <div class="card-body">

                            <h1>🔍</h1>

                            <h5>Search Treks</h5>

                            <router-link
                                to="/trekker/search"
                                class="btn btn-success mt-2">

                                Search

                            </router-link>

                        </div>

                    </div>

                </div>

                <div class="col-md-4">

                    <div class="card shadow border-0 text-center">

                        <div class="card-body">

                            <h1>📋</h1>

                            <h5>My Bookings</h5>

                            <router-link
                                to="/trekker/bookings"
                                class="btn btn-success mt-2">

                                View

                            </router-link>

                        </div>

                    </div>

                </div>

            </div>


            <!-- Available Treks -->

            <div class="card shadow mt-5">

                <div class="card-header bg-success text-white">

                    <h5 class="mb-0">

                        Available Treks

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

                                <th>Duration</th>

                                <th>Available Slots</th>

                                <th>Status</th>

                                <th>Action</th>

                            </tr>

                        </thead>

                        <tbody>

                            <tr
                                v-for="trek in treks"
                                :key="trek.id">

                                <td>{{ trek.id }}</td>

                                <td>{{ trek.name }}</td>

                                <td>{{ trek.location }}</td>

                                <td>{{ trek.difficulty }}</td>

                                <td>{{ trek.duration }} Days</td>

                                <td>{{ trek.available_slots }}</td>

                                <td>{{ trek.status }}</td>

                                <td>

                                    <router-link
                                        :to="'/trekker/view-trek/' + trek.id"
                                        class="btn btn-primary btn-sm">

                                        View

                                    </router-link>

                                </td>

                            </tr>

                            <tr v-if="treks.length===0">

                                <td colspan="8"
                                    class="text-center text-muted py-4">

                                    No treks available.

                                </td>

                            </tr>

                        </tbody>

                    </table>

                </div>

            </div>

        </div>

    </div>

    `,

    data(){

        return{

            trekker_name:"",

            treks:[]

        }

    },

    mounted(){

        this.loadDashboard()

    },

    methods:{

        async loadDashboard(){

            try{

                const response = await window.api.trekkerDashboard()

                const data = await response.json()

                if(data.success){

                    this.trekker_name = data.trekker_name

                    this.treks = data.treks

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