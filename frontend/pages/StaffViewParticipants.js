Vue.component("staff-view-participant", {

    template: `

    <div>

        <navbar role="staff"></navbar>

        <div class="container mt-3">

            <div class="card shadow">

                <div class="card-header bg-success text-white d-flex justify-content-between align-items-center">

                    <h4 class="mb-0">

                        👤 Participant Details

                    </h4>

                    <button
                        class="btn btn-light btn-sm"
                        @click="$router.go(-1)">

                        Back

                    </button>

                </div>

                <div class="card-body">

                    <div class="mb-2">
                        <strong>Trekker ID</strong>
                        <p class="mb-2">{{ participant.id }}</p>
                    </div>

                    <div class="mb-2">
                        <strong>Name</strong>
                        <p class="mb-2">{{ participant.name }}</p>
                    </div>

                    <div class="mb-2">
                        <strong>Email</strong>
                        <p class="mb-2">{{ participant.email }}</p>
                    </div>

                    <div class="mb-2">
                        <strong>Age</strong>
                        <p class="mb-2">{{ participant.age }}</p>
                    </div>

                    <div class="mb-2">
                        <strong>Gender</strong>
                        <p class="mb-2">{{ participant.gender }}</p>
                    </div>

                    <div class="mb-2">
                        <strong>Contact Number</strong>
                        <p class="mb-2">{{ participant.contact }}</p>
                    </div>

                    <div class="mb-2">
                        <strong>Emergency Contact</strong>
                        <p class="mb-2">{{ participant.emergency_contact }}</p>
                    </div>

                    <div class="mb-0">
                        <strong>Emergency Contact Relation</strong>
                        <p class="mb-0">{{ participant.emergency_contact_relation }}</p>
                    </div>

                </div>

            </div>

        </div>

    </div>

    `,

    data(){

        return{

            participant:{}

        }

    },

    mounted(){

        this.loadParticipant()

    },

    methods:{

        async loadParticipant(){

            try{

                const response = await window.api.viewParticipant(

                    this.$route.params.id

                )

                const data = await response.json()

                if(data.success){

                    this.participant = data.participant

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