Vue.component("admin-edit-staff", {

    template: `

    <div>

        <navbar role="admin"></navbar>

        <div class="container mt-4">

            <div class="row justify-content-center">

                <div class="col-lg-7">

                    <div class="card shadow">

                        <div class="card-header bg-success text-white">

                            <h4 class="mb-0">

                                ✏️ Edit Trek Staff

                            </h4>

                        </div>

                        <div class="card-body">

                            <div class="mb-3">

                                <label class="form-label">

                                    Full Name

                                </label>

                                <input
                                    type="text"
                                    class="form-control"
                                    v-model="staff.name">

                            </div>

                            <div class="mb-3">

                                <label class="form-label">

                                    Email

                                </label>

                                <input
                                    type="text"
                                    class="form-control"
                                    v-model="staff.email">

                            </div>

                            <div class="row">

                                <div class="col-md-6 mb-3">

                                    <label class="form-label">

                                        Age

                                    </label>

                                    <input
                                        type="number"
                                        class="form-control"
                                        v-model="staff.age">

                                </div>


                                <div class="col-md-6 mb-3">

                                    <label class="form-label">

                                        Gender

                                    </label>

                                    <select
                                        class="form-select"
                                        v-model="staff.gender">

                                        <option value="">

                                            Select Gender

                                        </option>

                                        <option>

                                            Male

                                        </option>

                                        <option>

                                            Female

                                        </option>

                                        <option>

                                            Other

                                        </option>

                                    </select>

                                </div>

                            </div>


                            <div class="mb-3">

                                <label class="form-label">

                                    Contact Number

                                </label>

                                <input
                                    type="text"
                                    class="form-control"
                                    v-model="staff.contact">

                            </div>


                            <div class="mb-4">

                                <label class="form-label">

                                    Trek Experience

                                </label>

                                <textarea
                                    rows="4"
                                    class="form-control"
                                    v-model="staff.experience">

                                </textarea>

                            </div>


                            <div class="d-flex justify-content-between">

                                <router-link
                                    to="/admin/staff"
                                    class="btn btn-secondary">

                                    Back

                                </router-link>

                                <button
                                    class="btn btn-success"
                                    @click="updateStaff">

                                    Update Staff

                                </button>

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

            staff: {

                name: "",

                age: "",

                gender: "",

                contact: "",

                experience: ""

            }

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

                if(data.success){

                    this.staff = data.staff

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


        async updateStaff() {

            try {

                const response = await window.api.editStaff(

                    this.$route.params.id,

                    this.staff

                )

                const data = await response.json()

                alert(data.message)

                if(data.success){

                    this.$router.push("/admin/staff")

                }

            }

            catch(error){

                console.error(error)

                alert("Something went wrong.")

            }

        }

    }

})