Vue.component("register", {

    template: `

    <div>

        <navbar></navbar>

        <div class="container mt-5">

            <div class="row justify-content-center">

                <div class="col-md-6">

                    <div class="card shadow">

                        <div class="card-header bg-success text-white text-center">

                            <h3>Trekker Registration</h3>

                        </div>

                        <div class="card-body">

                            <div class="mb-3">

                                <label class="form-label">Name</label>

                                <input
                                    type="text"
                                    class="form-control"
                                    v-model="name"
                                >

                            </div>

                            <div class="mb-3">

                                <label class="form-label">Email</label>

                                <input
                                    type="email"
                                    class="form-control"
                                    v-model="email"
                                >

                            </div>

                            <div class="mb-3">

                                <label class="form-label">Password</label>

                                <input
                                    type="password"
                                    class="form-control"
                                    v-model="password"
                                >

                            </div>

                            <div class="mb-3">

                                <label class="form-label">Age</label>

                                <input
                                    type="number"
                                    class="form-control"
                                    v-model="age"
                                >

                            </div>

                            <div class="mb-3">

                                <label class="form-label">Gender</label>

                                <select
                                    class="form-select"
                                    v-model="gender"
                                >

                                    <option value="">Select Gender</option>
                                    <option>Male</option>
                                    <option>Female</option>
                                    <option>Other</option>

                                </select>

                            </div>

                            <div class="mb-3">

                                <label class="form-label">Contact</label>

                                <input
                                    type="text"
                                    class="form-control"
                                    v-model="contact"
                                >

                            </div>

                            <div class="mb-3">

                                <label class="form-label">
                                    Emergency Contact
                                </label>

                                <input
                                    type="text"
                                    class="form-control"
                                    v-model="emergency_contact"
                                >

                            </div>

                            <div class="mb-3">

                                <label class="form-label">
                                    Emergency Contact Relation
                                </label>

                                <input
                                    type="text"
                                    class="form-control"
                                    v-model="emergency_contact_relation"
                                >

                            </div>

                            <div class="d-grid">

                                <button
                                    class="btn btn-success"
                                    @click="registerUser"
                                >

                                    Register

                                </button>

                            </div>

                            <div class="text-center mt-3">

                                Already have an account?

                                <router-link to="/login">

                                    Login

                                </router-link>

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

            name: "",
            email: "",
            password: "",
            age: "",
            gender: "",
            contact: "",
            emergency_contact: "",
            emergency_contact_relation: ""

        }

    },

    methods: {

        async registerUser() {

            // Validate Input
            if (
                !this.name ||
                !this.email ||
                !this.password ||
                !this.age ||
                !this.gender ||
                !this.contact ||
                !this.emergency_contact ||
                !this.emergency_contact_relation
            ) {

                alert("Please fill all fields.")

                return

            }

            // Prepare Data
            const userData = {

                name: this.name,
                email: this.email,
                password: this.password,
                age: this.age,
                gender: this.gender,
                contact: this.contact,
                emergency_contact: this.emergency_contact,
                emergency_contact_relation: this.emergency_contact_relation

            }

            try {

                // Call Register API
                const response = await window.api.register(userData)

                const data = await response.json()

                if (!data.success) {

                    alert(data.message)

                    return

                }

                alert(data.message)

                this.$router.push("/login")

            }

            catch (error) {

                console.error(error)

                alert("Something went wrong.")

            }

        }

    }

})