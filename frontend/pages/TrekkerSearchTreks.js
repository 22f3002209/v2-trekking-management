Vue.component("trekker-search-treks", {

    template: `

    <div>

        <navbar role="trekker"></navbar>

        <div class="container mt-4">

            <div class="text-center mb-5">

                <h1 class="text-success">

                    🔍 Search Treks

                </h1>

                <p class="text-muted">

                    Find your perfect trekking adventure.

                </p>

            </div>


            <!-- Search Filters -->

            <div class="card shadow mb-4">

                <div class="card-body">

                    <div class="row">

                        <div class="col-md-4">

                            <label class="form-label">

                                Location

                            </label>

                            <input
                                type="text"
                                class="form-control"
                                v-model="location"
                            >

                        </div>


                        <div class="col-md-4">

                            <label class="form-label">

                                Difficulty

                            </label>

                            <select
                                class="form-select"
                                v-model="difficulty">

                                <option value="">

                                    All

                                </option>

                                <option>

                                    Easy

                                </option>

                                <option>

                                    Moderate

                                </option>

                                <option>

                                    Hard

                                </option>

                            </select>

                        </div>


                        <div class="col-md-4">

                            <label class="form-label">

                                Duration (Days)

                            </label>

                            <input
                                type="number"
                                min="1"
                                class="form-control"
                                v-model="duration"
                            >

                        </div>

                    </div>

                    <div class="mt-4">

                        <button
                            class="btn btn-success me-2"
                            @click="searchTreks">

                            Search

                        </button>

                        <button
                            class="btn btn-secondary"
                            @click="resetFilters">

                            Reset

                        </button>

                    </div>

                </div>

            </div>


            <!-- Search Results -->

            <div class="card shadow">

                <div class="card-header bg-success text-white">

                    <h5 class="mb-0">

                        Search Results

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

                                    {{ trek.duration }} Days

                                </td>

                                <td>

                                    {{ trek.available_slots }}

                                </td>

                                <td>

                                    {{ trek.status }}

                                </td>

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

                                    No matching treks found.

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

            location:"",

            difficulty:"",

            duration:"",

            treks:[]

        }

    },

    mounted(){

        this.searchTreks()

    },

    methods:{

        async searchTreks(){

            try{

                const response = await window.api.searchTreks(

                    this.location,

                    this.difficulty,

                    this.duration

                )

                const data = await response.json()

                if(data.success){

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

        },

        resetFilters(){

            this.location = ""

            this.difficulty = ""

            this.duration = ""

            this.searchTreks()

        }

    }

})