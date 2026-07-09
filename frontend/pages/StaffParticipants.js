Vue.component("staff-participants", {

    template: `

    <div>

        <navbar role="staff"></navbar>

        <div class="container mt-4">

            <div class="mb-4">

                <h2 class="text-success">

                    🥾 Trek Participants

                </h2>

                <p class="text-muted">

                    View all registered participants.

                </p>

            </div>

            <div class="card shadow">

                <div class="card-body table-responsive">

                    <table class="table table-hover">

                        <thead class="table-success">

                            <tr>

                                <th>Booking ID</th>

                                <th>Trekker ID</th>

                                <th>Name</th>

                                <th>Email</th>

                                <th>Contact</th>

                                <th>Action</th>

                            </tr>

                        </thead>

                        <tbody>

                            <tr
                                v-for="participant in participants"
                                :key="participant.booking_id">

                                <td>

                                    {{ participant.booking_id }}

                                </td>

                                <td>

                                    {{ participant.trekker_id }}

                                </td>

                                <td>

                                    {{ participant.name }}

                                </td>

                                <td>

                                    {{ participant.email }}

                                </td>

                                <td>

                                    {{ participant.contact }}

                                </td>

                                <td>

                                    <router-link
                                        :to="'/staff/view-participant/'+participant.trekker_id"
                                        class="btn btn-primary btn-sm">

                                        View

                                    </router-link>

                                </td>

                            </tr>

                            <tr v-if="participants.length===0">

                                <td colspan="6" class="text-center">

                                    No participants found.

                                </td>

                            </tr>

                        </tbody>

                    </table>

                </div>

            </div>

            <div class="mt-4">

                <router-link
                    :to="'/staff/view-trek/'+$route.params.id"
                    class="btn btn-secondary">

                    Back

                </router-link>

            </div>

        </div>

    </div>

    `,

    data(){

        return{

            participants:[]

        }

    },

    mounted(){

        this.loadParticipants()

    },

    methods:{

        async loadParticipants(){

            try{

                const response = await window.api.getParticipants(

                    this.$route.params.id

                )

                const data = await response.json()

                if(data.success){

                    this.participants = data.participants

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