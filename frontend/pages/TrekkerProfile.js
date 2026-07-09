Vue.component("trekker-profile", {

    template: `

    <div>

        <navbar role="trekker"></navbar>

        <div class="container mt-4">

            <div class="row justify-content-center">

                <div class="col-lg-8">

                    <div class="card shadow">

                        <div class="card-header bg-success text-white">

                            <h4 class="mb-0">

                                👤 My Profile

                            </h4>

                        </div>

                        <div class="card-body">

                            <div class="row">

                                <div class="col-md-6 mb-3">

                                    <label class="form-label">

                                        Name

                                    </label>

                                    <input
                                        type="text"
                                        class="form-control"
                                        v-model="profile.name"
                                    >

                                </div>

                                <div class="col-md-6 mb-3">

                                    <label class="form-label">

                                        Email

                                    </label>

                                    <input
                                        type="email"
                                        class="form-control"
                                        v-model="profile.email"
                                        readonly
                                    >

                                </div>

                            </div>


                            <div class="row">

                                <div class="col-md-4 mb-3">

                                    <label class="form-label">

                                        Age

                                    </label>

                                    <input
                                        type="number"
                                        class="form-control"
                                        v-model="profile.age"
                                    >

                                </div>

                                <div class="col-md-4 mb-3">

                                    <label class="form-label">

                                        Gender

                                    </label>

                                    <select
                                        class="form-select"
                                        v-model="profile.gender">

                                        <option>Male</option>
                                        <option>Female</option>
                                        <option>Other</option>

                                    </select>

                                </div>

                                <div class="col-md-4 mb-3">

                                    <label class="form-label">

                                        Contact

                                    </label>

                                    <input
                                        type="text"
                                        class="form-control"
                                        v-model="profile.contact"
                                    >

                                </div>

                            </div>


                            <div class="mb-3">

                                <label class="form-label">

                                    Emergency Contact

                                </label>

                                <input
                                    type="text"
                                    class="form-control"
                                    v-model="profile.emergency_contact"
                                >

                            </div>


                            <div class="mb-4">

                                <label class="form-label">

                                    Emergency Contact Relation

                                </label>

                                <input
                                    type="text"
                                    class="form-control"
                                    v-model="profile.emergency_contact_relation"
                                >

                            </div>


                            <div class="text-end">

                                <button
                                    class="btn btn-success"
                                    @click="updateProfile">

                                    Update Profile

                                </button>

                            </div>

                        </div>

                    </div>

                </div>

            </div>

        </div>

    </div>

    `,

    data(){

        return{

            profile:{}

        }

    },

    mounted(){

        this.loadProfile()

    },

    methods:{

        async loadProfile(){

            try{

                const response = await window.api.getProfile()

                const data = await response.json()

                if(data.success){

                    this.profile = data.profile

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

        async updateProfile(){

            // Validate required fields
            if(

                !this.profile.name ||
                !this.profile.age ||
                !this.profile.gender ||
                !this.profile.contact ||
                !this.profile.emergency_contact ||
                !this.profile.emergency_contact_relation

            ){

                alert("All fields are required.")

                return

            }


            try{

                const response = await window.api.updateProfile(

                    this.profile

                )

                const data = await response.json()

                alert(data.message)

                if(data.success){

                    this.loadProfile()

                }

            }

            catch(error){

                console.error(error)

                alert("Something went wrong.")

            }

        }

    }

})