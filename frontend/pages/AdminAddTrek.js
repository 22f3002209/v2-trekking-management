Vue.component("admin-add-trek", {

    template: `

    <div>

        <!-- Navbar -->
        <navbar role="admin"></navbar>

        <div class="container mt-4">

            <div class="card shadow">

                <div class="card-header bg-success text-white">

                    <h3>Add Trek</h3>

                </div>

                <div class="card-body">

                    <div class="row">

                        <div class="col-md-6 mb-3">

                            <label class="form-label">
                                Trek Name
                            </label>

                            <input
                                type="text"
                                class="form-control"
                                v-model="trek.name"
                            >

                        </div>

                        <div class="col-md-6 mb-3">

                            <label class="form-label">
                                Location
                            </label>

                            <input
                                type="text"
                                class="form-control"
                                v-model="trek.location"
                            >

                        </div>

                    </div>


                    <div class="row">

                        <div class="col-md-4 mb-3">

                            <label class="form-label">
                                Difficulty
                            </label>

                            <select
                                class="form-select"
                                v-model="trek.difficulty"
                            >

                                <option value="">Select</option>
                                <option>Easy</option>
                                <option>Moderate</option>
                                <option>Hard</option>

                            </select>

                        </div>


                        <div class="col-md-4 mb-3">

                            <label class="form-label">
                                Duration (Days)
                            </label>

                            <input
                                type="number"
                                class="form-control"
                                v-model="trek.duration"
                            >

                        </div>


                        <div class="col-md-4 mb-3">

                            <label class="form-label">
                                Total Slots
                            </label>

                            <input
                                type="number"
                                class="form-control"
                                v-model="trek.total_slots"
                            >

                        </div>

                    </div>


                    <div class="mb-3">

                        <label class="form-label">
                            Description
                        </label>

                        <textarea
                            class="form-control"
                            rows="3"
                            v-model="trek.description"
                        ></textarea>

                    </div>


                    <div class="row">

                        <div class="col-md-4 mb-3">

                            <label class="form-label">
                                Start Date
                            </label>

                            <input
                                type="date"
                                class="form-control"
                                v-model="trek.start_date"
                            >

                        </div>


                        <div class="col-md-4 mb-3">

                            <label class="form-label">
                                End Date
                            </label>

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
                        </select>
                        </div>
                        
                        


                        <div class="col-md-4 mb-3">

                            <label class="form-label">
                                Assign Staff
                            </label>

                            <select
                                class="form-select"
                                v-model="trek.assigned_staff_id"
                            >

                                <option value="">
                                    Select Staff
                                </option>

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


                    <div class="mt-4">

                        <button
                            class="btn btn-success me-2"
                            @click="addTrek"
                        >

                            Save Trek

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

    </div>

    `,

    data() {

        return {

            trek: {

                name: "",

                location: "",

                difficulty: "",

                duration: "",

                total_slots: "",

                description: "",

                start_date: "",

                end_date: "",

                status: "",

                assigned_staff_id: ""

            },

            staffList: []

        }

    },

    mounted() {

        this.loadStaff()

    },

    methods: {

        // Load Staff
        async loadStaff() {

            try {

                const response = await window.api.getAllStaff()

                const data = await response.json()

                if(data.success){

                    this.staffList = data.staff

                }

            }

            catch(error){

                console.error(error)

            }

        },


        // Add Trek
        async addTrek() {

            try{

                const response = await window.api.addTrek(this.trek)

                const data = await response.json()

                alert(data.message)

                if(data.success){

                    this.$router.push("/admin/treks")

                }

            }

            catch(error){

                console.error(error)

                alert("Something went wrong.")

            }

        }

    }

})