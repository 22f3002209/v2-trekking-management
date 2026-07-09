Vue.component("staff-update-trek", {

    template: `

    <div>

        <navbar role="staff"></navbar>

        <div class="container mt-4">

            <div class="row justify-content-center">

                <div class="col-lg-6">

                    <div class="card shadow">

                        <div class="card-header bg-success text-white">

                            <h4 class="mb-0">

                                ✏️ Update Trek

                            </h4>

                        </div>

                        <div class="card-body">

                            <div class="mb-3">

                                <label class="form-label">

                                    Trek Name

                                </label>

                                <input
                                    type="text"
                                    class="form-control"
                                    v-model="trek.name"
                                    disabled>

                            </div>

                            <div class="mb-3">

                                <label class="form-label">

                                    Total Slots

                                </label>

                                <input
                                    type="number"
                                    class="form-control"
                                    v-model="trek.total_slots"
                                    disabled>

                            </div>

                            <div class="mb-3">

                                <label class="form-label">

                                    Available Slots

                                </label>

                                <input
                                    type="number"
                                    class="form-control"
                                    v-model="trek.available_slots">

                            </div>

                            <div class="mb-4">

                                <label class="form-label">

                                    Trek Status

                                </label>

                                <select
                                    class="form-select"
                                    v-model="trek.status">

                                    <option>

                                        Open

                                    </option>

                                    <option>

                                        Closed

                                    </option>

                                    <option>

                                        Started

                                    </option>

                                    <option>

                                        Ongoing

                                    </option>

                                    <option>

                                        Completed

                                    </option>

                                </select>

                            </div>

                            <div class="d-flex justify-content-between">

                                <router-link
                                    :to="'/staff/view-trek/'+trek.id"
                                    class="btn btn-secondary">

                                    Back

                                </router-link>

                                <button
                                    class="btn btn-success"
                                    @click="updateTrek">

                                    Update Trek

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

            trek:{}

        }

    },

    mounted(){

        this.loadTrek()

    },

    methods:{

        async loadTrek(){

            try{

                const response = await window.api.viewAssignedTrek(

                    this.$route.params.id

                )

                const data = await response.json()

                if(data.success){

                    this.trek = data.trek

                }

                else{

                    alert(data.message)

                    this.$router.push("/staff/dashboard")

                }

            }

            catch(error){

                console.error(error)

                alert("Something went wrong.")

            }

        },

        async updateTrek(){

            try{

                const payload={

                    available_slots:this.trek.available_slots,

                    status:this.trek.status

                }

                const response=await window.api.updateAssignedTrek(

                    this.trek.id,

                    payload

                )

                const data=await response.json()

                if(data.success){

                    alert(data.message)

                    this.$router.push("/staff/view-trek/"+this.trek.id)

                }

                else{

                    alert(data.message)

                }

            }

            catch(error){

                console.error(error)

                alert("Something went wrong.")

            }

        }

    }

})