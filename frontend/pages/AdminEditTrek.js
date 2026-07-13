Vue.component("admin-edit-trek", {

    template: `

    <div>

        <!-- Navbar -->
        <navbar role="admin"></navbar>

        <div class="container mt-4">

            <div class="card shadow">

                <div class="card-header bg-success text-white">

                    <h3>Edit Trek</h3>

                </div>

                <div class="card-body">

                    <div class="row">

                        <div class="col-md-6 mb-3">

                            <label class="form-label">Trek Name</label>

                            <input
                                type="text"
                                class="form-control"
                                v-model="trek.name"
                            >

                        </div>

                        <div class="col-md-6 mb-3">

                            <label class="form-label">Location</label>

                            <input
                                type="text"
                                class="form-control"
                                v-model="trek.location"
                            >

                        </div>

                    </div>


                    <div class="row">

                        <div class="col-md-4 mb-3">

                            <label class="form-label">Difficulty</label>

                            <select
                                class="form-select"
                                v-model="trek.difficulty"
                            >

                                <option>Easy</option>
                                <option>Moderate</option>
                                <option>Hard</option>

                            </select>

                        </div>


                        <div class="col-md-4 mb-3">

                            <label class="form-label">Duration</label>

                            <input
                                type="number"
                                class="form-control"
                                v-model="trek.duration"
                            >

                        </div>


                        <div class="col-md-4 mb-3">

                            <label class="form-label">Total Slots</label>

                            <input
                                type="number"
                                class="form-control"
                                v-model="trek.total_slots"
                            >

                        </div>

                    </div>


                    <div class="mb-3">

                        <label class="form-label">Description</label>

                        <textarea
                            rows="3"
                            class="form-control"
                            v-model="trek.description"
                        ></textarea>

                    </div>


                    <div class="row">

                        <div class="col-md-4 mb-3">

                            <label class="form-label">Start Date</label>

                            <input
                                type="date"
                                class="form-control"
                                v-model="trek.start_date"
                            >

                        </div>


                        <div class="col-md-4 mb-3">

                            <label class="form-label">End Date</label>

                            <input
                                type="date"
                                class="form-control"
                                v-model="trek.end_date"
                            >

                        </div>


                        <div class="col-md-4 mb-3">

                            <label class="form-label">Status</label>

                            <select
                                class="form-select"
                                v-model="trek.status"
                            >

                                <option value="">Select Status</option>
                                
                                <option>Pending</option>
                                <option>Approved</option>
                                <option>Open</option>
                                <option>Closed</option>
                                <option>Completed</option>

                            </select>

                        </div>

                    </div>


                    <div class="row">

                        <div class="col-md-6 mb-3">

                            <label class="form-label">

                                Assign Staff

                            </label>

                            <select
                                class="form-select"
                                v-model="trek.assigned_staff_id"
                            >

                                <option
                                    v-for="staff in staffList"
                                    :key="staff.id"
                                    :value="staff.id"
                                >

                                    {{ staff.name }}

                                </option>

                            </select>

                        </div>

                    </div>


                    <button
                        class="btn btn-success me-2"
                        @click="updateTrek"
                    >

                        Update Trek

                    </button>


                    <router-link
                        to="/admin/treks"
                        class="btn btn-secondary"
                    >

                        Cancel

                    </router-link>

                </div>

            </div>

        </div>

    </div>

    `,

    data() {

        return {

            trek: {},

            staffList: []

        }

    },

    mounted() {

        this.loadTrek()

        this.loadStaff()

    },

    methods: {

        // Load Trek Details
        async loadTrek() {

            try {

                const response = await window.api.adminviewTrek(

                    this.$route.params.id

                )

                const data = await response.json()

                if (data.success) {

                    this.trek = data.trek

                }

                else {

                    alert(data.message)

                }

            }

            catch (error) {

                console.error(error)

            }

        },


        // Load Staff List
        async loadStaff() {

            try {

                const response = await window.api.getAllStaff()

                const data = await response.json()

                if (data.success) {

                    this.staffList = data.staff

                }

            }

            catch (error) {

                console.error(error)

            }

        },


        // Update Trek
        async updateTrek() {

            try {

                const response = await window.api.editTrek(

                    this.trek.id,

                    this.trek

                )

                const data = await response.json()

                alert(data.message)

                if (data.success) {

                    this.$router.push("/admin/treks")

                }

            }

            catch (error) {

                console.error(error)

                alert("Something went wrong.")

            }

        }

    }

})