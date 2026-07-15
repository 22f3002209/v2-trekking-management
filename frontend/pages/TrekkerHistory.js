Vue.component("trekker-history", {

    template: `

    <div>

        <navbar role="trekker"></navbar>

        <div class="container mt-4">

            <div class="text-center mb-5">

                <h1 class="text-success">

                    📊 Trekking History

                </h1>

                <p class="text-muted">

                    View your completed trekking adventures.

                </p>

            </div>

            <div class="text-end mb-3">

                <button
                    class="btn btn-success"
                    @click="exportCSV">

                    Export CSV

                </button>

            </div>

            <div class="card shadow">

                <div class="card-header bg-success text-white">

                    <h5 class="mb-0">

                        Completed Treks

                    </h5>

                </div>

                <div class="card-body table-responsive">

                    <table class="table table-hover align-middle">

                        <thead class="table-success">

                            <tr>

                                <th>Trek Name</th>

                                <th>Location</th>

                                <th>Difficulty</th>

                                <th>Duration</th>

                                <th>Trek Staff</th>

                                <th>Completed On</th>

                            </tr>

                        </thead>

                        <tbody>

                            <tr
                                v-for="trek in history"
                                :key="trek.completed_on + trek.trek_name">

                                <td>{{ trek.trek_name }}</td>

                                <td>{{ trek.location }}</td>

                                <td>{{ trek.difficulty }}</td>

                                <td>{{ trek.duration }} Days</td>

                                <td>{{ trek.staff_name }}</td>

                                <td>{{ trek.completed_on }}</td>

                            </tr>

                            <tr v-if="history.length===0">

                                <td
                                    colspan="5"
                                    class="text-center text-muted py-4">

                                    No trekking history available.

                                </td>

                            </tr>

                        </tbody>

                    </table>

                </div>

            </div>

        </div>

    </div>

    `,

    data(){

        return{

            history:[]

        }

    },

    mounted(){

        this.loadHistory()

    },

    methods:{

        async loadHistory(){

            try{

                const response = await window.api.trekkingHistory()

                const data = await response.json()

                if(data.success){

                    this.history = data.history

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
        
        async exportCSV(){

            try{

                const response = await window.api.exportHistory()

                const data = await response.json()

                alert(data.message)

            }

            catch(error){

                console.error(error)

                alert("Something went wrong.")

            }

        }

    }

})