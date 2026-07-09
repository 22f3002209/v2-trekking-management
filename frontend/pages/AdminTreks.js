Vue.component("admin-treks", {

    template: `

    <div>

        <!-- Navbar -->
        <navbar role="admin"></navbar>

        <div class="container mt-4">

            <!-- Heading -->

            <div class="d-flex justify-content-between align-items-center mb-4">

                <div>

                    <h2 class="text-success">

                        🧗🏻 Manage Treks

                    </h2>

                    <p class="text-muted">

                        View, Add, Edit and Delete Trek Routes

                    </p>

                </div>

                <router-link
                    to="/admin/add-trek"
                    class="btn btn-success">

                    <i class="bi bi-plus-circle"></i>

                    Add Trek

                </router-link>

            </div>


            <!-- Search -->

            <div class="row mb-3">

                <div class="col-md-6">

                    <input
                        type="text"
                        class="form-control"
                        placeholder="Search Trek Name..."
                        v-model="searchText"
                    >

                </div>

            </div>


            <!-- Trek Table -->

            <div class="card shadow">

                <div class="card-body">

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

                                <th width="220">

                                    Actions

                                </th>

                            </tr>

                        </thead>

                        <tbody>

                            <tr
                                v-for="trek in filteredTreks"
                                :key="trek.id"
                            >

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
                                        :to="'/admin/view-trek/' + trek.id"
                                        class="btn btn-info btn-sm"
                                    >

                                        View

                                    </router-link>


                                    <router-link
                                        v-if="trek.status != 'Completed'"
                                        :to="'/admin/edit-trek/' + trek.id"
                                        class="btn btn-success btn-sm">

                                        Edit Trek

                                    </router-link>

                                    <button
                                        v-else
                                        class="btn btn-secondary btn-sm"
                                        disabled>

                                        Completed

                                    </button>

                                    <button
                                        class="btn btn-danger btn-sm"
                                        @click="deleteTrek(trek.id)"
                                        :disabled="trek.status == 'Completed'">

                                        Delete

                                    </button>

                                </td>

                            </tr>


                            <tr
                                v-if="filteredTreks.length===0"
                            >

                                <td
                                    colspan="8"
                                    class="text-center"
                                >

                                    No Trek Found.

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

            treks: [],

            searchText: ""

        }

    },

    computed: {

        filteredTreks() {

            return this.treks.filter(trek =>

                trek.name
                    .toLowerCase()
                    .includes(
                        this.searchText.toLowerCase()
                    )

            )

        }

    },

    mounted() {

        this.loadTreks()

    },

    methods: {

        // Load All Treks
        async loadTreks() {

            try {

                const response = await window.api.getAllTreks()

                const data = await response.json()

                if (data.success) {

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

        },


        // Delete Trek
        async deleteTrek(id) {

            const confirmDelete = confirm(

                "Are you sure you want to delete this trek?"

            )

            if (!confirmDelete) {

                return

            }

            try {

                const response = await window.api.deleteTrek(id)

                const data = await response.json()

                alert(data.message)

                if (data.success) {

                    this.loadTreks()

                }

            }

            catch (error) {

                console.error(error)

                alert("Something went wrong.")

            }

        }

    }

})