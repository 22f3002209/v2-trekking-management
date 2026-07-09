Vue.component("admin-history",{

template:`

<div>

    <navbar role="admin"></navbar>

    <div class="container mt-4">

        <div class="text-center mb-5">

            <h1 class="text-success">

                📊 Trek History

            </h1>

            <p class="text-muted">

                View all completed trekking records.

            </p>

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

                            <th>ID</th>

                            <th>Trek</th>

                            <th>Trekker</th>

                            <th>Staff</th>

                            <th>Completed On</th>

                            <th>Action</th>

                        </tr>

                    </thead>

                    <tbody>

                        <tr
                            v-for="history in histories"
                            :key="history.id">

                            <td>{{ history.id }}</td>

                            <td>{{ history.trek_name }}</td>

                            <td>{{ history.trekker_name }}</td>

                            <td>{{ history.staff_name }}</td>

                            <td>{{ history.completed_on }}</td>

                            <td>

                                <router-link
                                    :to="'/admin/view-history/' + history.id"
                                    class="btn btn-primary btn-sm">

                                    View

                                </router-link>

                            </td>

                        </tr>

                        <tr v-if="histories.length===0">

                            <td
                                colspan="6"
                                class="text-center text-muted py-4">

                                No completed trek history available.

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

        histories:[]

    }

},

mounted(){

    this.loadHistory()

},

methods:{

    async loadHistory(){

        try{

            const response = await window.api.getHistory()

            const data = await response.json()

            if(data.success){

                this.histories = data.history

            }

        }

        catch(error){

            console.error(error)

            alert("Something went wrong.")

        }

    }

}

})