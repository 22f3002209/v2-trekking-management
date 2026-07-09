Vue.component("admin-view-trek", {

    template: `

    <div>

        <navbar role="admin"></navbar>

        <div class="container mt-3">

            <div class="card shadow">

                <div class="card-header bg-success text-white">

                    <div class="d-flex justify-content-between align-items-center">

                        <h3 class="mb-0">

                            Trek Details

                        </h3>

                        <router-link
                            to="/admin/treks"
                            class="btn btn-light btn-sm">

                            ← Back

                        </router-link>

                    </div>

                </div>

                <div class="card-body">

                    <div class="row mb-3">

                        <div class="col-md-3">

                            <strong>Trek Name</strong>

                        </div>

                        <div class="col-md-3">

                            {{ trek.name }}

                        </div>

                        <div class="col-md-3">

                            <strong>Location</strong>

                        </div>

                        <div class="col-md-3">

                            {{ trek.location }}

                        </div>

                    </div>

                    <div class="row mb-3">

                        <div class="col-md-3">

                            <strong>Difficulty</strong>

                        </div>

                        <div class="col-md-3">

                            {{ trek.difficulty }}

                        </div>

                        <div class="col-md-3">

                            <strong>Duration</strong>

                        </div>

                        <div class="col-md-3">

                            {{ trek.duration }} Days

                        </div>

                    </div>

                    <div class="row mb-3">

                        <div class="col-md-3">

                            <strong>Status</strong>

                        </div>

                        <div class="col-md-3">

                            {{ trek.status }}

                        </div>

                        <div class="col-md-3">

                            <strong>Assigned Staff</strong>

                        </div>

                        <div class="col-md-3">

                            {{ trek.assigned_staff }}

                        </div>

                    </div>

                    <div class="row mb-3">

                        <div class="col-md-3">

                            <strong>Total Slots</strong>

                        </div>

                        <div class="col-md-3">

                            {{ trek.total_slots }}

                        </div>

                        <div class="col-md-3">

                            <strong>Available Slots</strong>

                        </div>

                        <div class="col-md-3">

                            {{ trek.available_slots }}

                        </div>

                    </div>

                    <div class="row mb-3">

                        <div class="col-md-3">

                            <strong>Start Date</strong>

                        </div>

                        <div class="col-md-3">

                            {{ trek.start_date }}

                        </div>

                        <div class="col-md-3">

                            <strong>End Date</strong>

                        </div>

                        <div class="col-md-3">

                            {{ trek.end_date }}

                        </div>

                    </div>

                    <hr>

                    <div class="mb-4">

                        <strong>Description</strong>

                        <p class="mt-2">

                            {{ trek.description }}

                        </p>

                    </div>

                    <h5 class="mb-3">

                        Booking Statistics

                    </h5>

                    <div class="row">

                        <div class="col-md-3">

                            <div class="card text-center">

                                <div class="card-body">

                                    <h4>

                                        {{ trek.total_bookings }}

                                    </h4>

                                    <small>

                                        Total Bookings

                                    </small>

                                </div>

                            </div>

                        </div>

                        <div class="col-md-3">

                            <div class="card text-center">

                                <div class="card-body">

                                    <h4>

                                        {{ trek.booked_count }}

                                    </h4>

                                    <small>

                                        Booked

                                    </small>

                                </div>

                            </div>

                        </div>

                        <div class="col-md-3">

                            <div class="card text-center">

                                <div class="card-body">

                                    <h4>

                                        {{ trek.cancelled_count }}

                                    </h4>

                                    <small>

                                        Cancelled

                                    </small>

                                </div>

                            </div>

                        </div>

                        <div class="col-md-3">

                            <div class="card text-center">

                                <div class="card-body">

                                    <h4>

                                        {{ trek.completed_count }}

                                    </h4>

                                    <small>

                                        Completed

                                    </small>

                                </div>

                            </div>

                        </div>

                    </div>

                </div>

            </div>

        </div>

    </div>

    `,

    data() {

        return {

            trek: {}

        }

    },

    mounted() {

        this.loadTrek()

    },

    methods: {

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

                alert("Something went wrong.")

            }

        }

    }

})