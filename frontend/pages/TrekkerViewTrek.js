Vue.component("trekker-view-trek", {

    template: `

    <div>

        <!-- Navbar -->
        <navbar role="trekker"></navbar>

        <div class="container mt-3">

            <div class="card shadow">

                <div class="card-header bg-success text-white">

                    <div class="d-flex justify-content-between align-items-center">

                        <h3 class="mb-0">

                            🏔️ Trek Details

                        </h3>

                        <button
                            class="btn btn-light btn-sm"
                            @click="$router.go(-1)">

                            Back

                        </button>

                    </div>

                </div>

                <div class="card-body">

                    <div class="row border-bottom py-2">

                        <div class="col-md-4">

                            <strong>Trek ID</strong>

                        </div>

                        <div class="col-md-8">

                            {{ trek.id }}

                        </div>

                    </div>

                    <div class="row border-bottom py-2">

                        <div class="col-md-4">

                            <strong>Trek Name</strong>

                        </div>

                        <div class="col-md-8">

                            {{ trek.name }}

                        </div>

                    </div>

                    <div class="row border-bottom py-2">

                        <div class="col-md-4">

                            <strong>Location</strong>

                        </div>

                        <div class="col-md-8">

                            {{ trek.location }}

                        </div>

                    </div>

                    <div class="row border-bottom py-2">

                        <div class="col-md-4">

                            <strong>Difficulty</strong>

                        </div>

                        <div class="col-md-8">

                            {{ trek.difficulty }}

                        </div>

                    </div>

                    <div class="row border-bottom py-2">

                        <div class="col-md-4">

                            <strong>Duration</strong>

                        </div>

                        <div class="col-md-8">

                            {{ trek.duration }} Days

                        </div>

                    </div>

                    <div class="row border-bottom py-2">

                        <div class="col-md-4">

                            <strong>Description</strong>

                        </div>

                        <div class="col-md-8">

                            {{ trek.description }}

                        </div>

                    </div>

                    <div class="row border-bottom py-2">

                        <div class="col-md-4">

                            <strong>Total Slots</strong>

                        </div>

                        <div class="col-md-8">

                            {{ trek.total_slots }}

                        </div>

                    </div>

                    <div class="row border-bottom py-2">

                        <div class="col-md-4">

                            <strong>Available Slots</strong>

                        </div>

                        <div class="col-md-8">

                            {{ trek.available_slots }}

                        </div>

                    </div>

                    <div class="row border-bottom py-2">

                        <div class="col-md-4">

                            <strong>Start Date</strong>

                        </div>

                        <div class="col-md-8">

                            {{ trek.start_date }}

                        </div>

                    </div>

                    <div class="row border-bottom py-2">

                        <div class="col-md-4">

                            <strong>End Date</strong>

                        </div>

                        <div class="col-md-8">

                            {{ trek.end_date }}

                        </div>

                    </div>

                    <div class="row border-bottom py-2">

                        <div class="col-md-4">

                            <strong>Assigned Staff</strong>

                        </div>

                        <div class="col-md-8">

                            {{ trek.assigned_staff }}

                        </div>

                    </div>

                    <div class="row py-2">

                        <div class="col-md-4">

                            <strong>Status</strong>

                        </div>

                        <div class="col-md-8">

                            <span
                                class="badge"
                                :class="{

                                    'bg-secondary': trek.status=='Pending',

                                    'bg-info text-dark': trek.status=='Approved',

                                    'bg-success': trek.status=='Open',

                                    'bg-danger': trek.status=='Closed',

                                    'bg-dark': trek.status=='Completed'

                                }">

                                {{ trek.status }}

                            </span>

                        </div>

                    </div>

                    <div class="text-end mt-4">

                        <button
                            class="btn btn-success"
                            @click="bookTrek">

                            Book Trek

                        </button>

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

                const response = await window.api.trekkerviewTrek(

                    this.$route.params.id

                )

                const data = await response.json()

                if(data.success){

                    this.trek = data.trek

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

        async bookTrek(){

            if(!confirm("Do you want to book this trek?")){

                return

            }

            try{

                const response = await window.api.bookTrek(

                    this.trek.id

                )

                const data = await response.json()

                alert(data.message)

                if(data.success){

                    this.loadTrek()

                }

            }

            catch(error){

                console.error(error)

                alert("Something went wrong.")

            }

        }

    }

})