Vue.component("admin-view-history",{

template:`

<div>

    <navbar role="admin"></navbar>

    <div class="container mt-4">

        <div class="card shadow">

            <div class="card-header bg-success text-white">

                <div class="d-flex justify-content-between align-items-center">

                    <h3 class="mb-0">

                        📊 Completed Trek History

                    </h3>

                    <router-link
                        to="/admin/history"
                        class="btn btn-light btn-sm">

                        ← Back

                    </router-link>

                </div>

            </div>

            <div class="card-body">

                <h2 class="text-dark mb-4">

                    {{ history.trek_name }}

                </h2>

                <div class="row">

                    <div class="col-md-6">

                        <p><strong>Location:</strong> {{ history.location }}</p>

                        <p><strong>Difficulty:</strong> {{ history.difficulty }}</p>

                        <p><strong>Duration:</strong> {{ history.duration }} Days</p>

                        <p><strong>Guide:</strong> {{ history.staff_name }}</p>

                        <p><strong>Guide Email:</strong> {{ history.staff_email }}</p>

                        <p><strong>Completed On:</strong> {{ history.completed_on }}</p>

                    </div>

                </div>

                <hr class="my-4">

                <h4 class="text-primary mb-3">

                    Participants

                </h4>

                <div class="table-responsive">

                    <table class="table table-bordered table-hover">

                        <thead class="table-success">

                            <tr>

                                <th>Name</th>

                                <th>Email</th>

                                <th>Rating</th>

                                <th>Feedback</th>

                            </tr>

                        </thead>

                        <tbody>

                            <tr>

                                <td>{{ history.trekker_name }}</td>

                                <td>{{ history.trekker_email }}</td>

                                <td>

                                    <span v-if="history.rating">

                                        ⭐ {{ history.rating }}/5

                                    </span>

                                    <span
                                        v-else
                                        class="text-muted">

                                        N/A

                                    </span>

                                </td>

                                <td>

                                    <span v-if="history.feedback">

                                        {{ history.feedback }}

                                    </span>

                                    <span
                                        v-else
                                        class="text-muted">

                                        N/A

                                    </span>

                                </td>

                            </tr>

                        </tbody>

                    </table>

                </div>

            </div>

        </div>

    </div>

</div>

`,

data(){

    return{

        history:{}

    }

},

mounted(){

    this.loadHistory()

},

methods:{

    async loadHistory(){

        try{

            const response = await window.api.viewHistory(

                this.$route.params.id

            )

            const data = await response.json()

            if(data.success){

                this.history = data.history

            }

            else{

                alert(data.message)

                this.$router.push("/admin/history")

            }

        }

        catch(error){

            console.error(error)

            alert("Something went wrong.")

        }

    }

}

})