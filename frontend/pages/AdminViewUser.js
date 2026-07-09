Vue.component("admin-view-user", {

    template: `

    <div>

        <navbar role="admin"></navbar>

        <div class="container mt-3">

            <div class="card shadow">

                <div class="card-header bg-success text-white">

                    <div class="d-flex justify-content-between align-items-center">

                        <h3 class="mb-0">

                            Trekker Details

                        </h3>

                        <router-link
                            to="/admin/users"
                            class="btn btn-light btn-sm">

                            Back

                        </router-link>

                    </div>

                </div>

                <div class="card-body">

                    <div class="row">

                        <div class="col-md-6 mb-2">

                            <strong>User ID</strong>

                            <p>{{ user.id }}</p>

                        </div>

                        <div class="col-md-6 mb-2">

                            <strong>Name</strong>

                            <p>{{ user.name }}</p>

                        </div>

                    </div>

                    <div class="row">

                        <div class="col-md-6 mb-2">

                            <strong>Email</strong>

                            <p>{{ user.email }}</p>

                        </div>

                        <div class="col-md-6 mb-2">

                            <strong>Contact</strong>

                            <p>{{ user.contact }}</p>

                        </div>

                    </div>

                    <div class="row">

                        <div class="col-md-6 mb-2">

                            <strong>Age</strong>

                            <p>{{ user.age }}</p>

                        </div>

                        <div class="col-md-6 mb-2">

                            <strong>Gender</strong>

                            <p>{{ user.gender }}</p>

                        </div>

                    </div>

                    <div class="row">

                        <div class="col-md-6 mb-2">

                            <strong>Emergency Contact</strong>

                            <p>{{ user.emergency_contact }}</p>

                        </div>

                        <div class="col-md-6 mb-2">

                            <strong>Relation</strong>

                            <p>{{ user.emergency_contact_relation }}</p>

                        </div>

                    </div>

                    <div class="row">

                        <div class="col-md-6 mb-2">

                            <strong>Total Bookings</strong>

                            <p>{{ user.total_bookings }}</p>

                        </div>

                        <div class="col-md-6 mb-2">

                            <strong>Completed Treks</strong>

                            <p>{{ user.completed_treks }}</p>

                        </div>

                    </div>

                    <div class="row">

                        <div class="col-md-6 mb-2">

                            <strong>Status</strong>

                            <p>

                                <span
                                    v-if="user.is_active"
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

                        <div class="col-md-6 mb-2">

                            <strong>Joined On</strong>

                            <p>{{ user.created_on }}</p>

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

            user: {}

        }

    },

    mounted() {

        this.loadUser()

    },

    methods: {

        async loadUser() {

            try {

                const response = await window.api.viewUser(
                    this.$route.params.id
                )

                const data = await response.json()

                if (data.success) {

                    this.user = data.user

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