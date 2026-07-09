Vue.component("admin-view-staff", {

    template: `

    <div>

        <navbar role="admin"></navbar>

        <div class="container mt-3">

            <div class="card shadow">

                <div class="card-header bg-success text-white">

                    <div class="d-flex justify-content-between align-items-center">

                        <h3 class="mb-0">

                            Staff Details

                        </h3>

                        <router-link
                            to="/admin/staff"
                            class="btn btn-light btn-sm">

                            Back

                        </router-link>

                    </div>

                </div>

                <div class="card-body">

                    <div class="row">

                        <div class="col-md-6 mb-2">

                            <strong>Staff ID</strong>

                            <p>{{ staff.id }}</p>

                        </div>

                        <div class="col-md-6 mb-2">

                            <strong>Name</strong>

                            <p>{{ staff.name }}</p>

                        </div>

                    </div>

                    <div class="row">

                        <div class="col-md-6 mb-2">

                            <strong>Email</strong>

                            <p>{{ staff.email }}</p>

                        </div>

                        <div class="col-md-6 mb-2">

                            <strong>Contact</strong>

                            <p>{{ staff.contact }}</p>

                        </div>

                    </div>

                    <div class="row">

                        <div class="col-md-6 mb-2">

                            <strong>Age</strong>

                            <p>{{ staff.age }}</p>

                        </div>

                        <div class="col-md-6 mb-2">

                            <strong>Gender</strong>

                            <p>{{ staff.gender }}</p>

                        </div>

                    </div>

                    <div class="row">

                        <div class="col-md-6 mb-2">

                            <strong>Experience</strong>

                            <p>{{ staff.experience }} Years</p>

                        </div>

                        <div class="col-md-6 mb-2">

                            <strong>Status</strong>

                            <p>

                                <span
                                    v-if="staff.is_active"
                                    class="badge bg-success">

                                    Active

                                </span>

                                <span
                                    v-else
                                    class="badge bg-danger">

                                    Inactive

                                </span>

                            </p>

                        </div>

                    </div>

                    <div class="row">

                        <div class="col-md-12 mb-2">

                            <strong>Created On</strong>

                            <p>{{ staff.created_on }}</p>

                        </div>

                    </div>

                </div>

            </div>

        </div>

    </div>

    `,

    data() {

        return {

            staff: {}

        }

    },

    mounted() {

        this.loadStaff()

    },

    methods: {

        async loadStaff() {

            try {

                const response = await window.api.viewStaff(
                    this.$route.params.id
                )

                const data = await response.json()

                if (data.success) {

                    this.staff = data.staff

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