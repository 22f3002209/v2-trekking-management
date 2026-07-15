Vue.component("staff-history",{

template:`

<div>

    <navbar role="staff"></navbar>

    <div class="container mt-4">

        <h2 class="text-success mb-4">

            Completed Trek History

        </h2>

        <div
            v-if="history.length==0"
            class="alert alert-info">

            No completed treks yet.

        </div>

        <table
            v-else
            class="table table-bordered table-hover">

            <thead class="table-success">

                <tr>

                    <th>Name</th>

                    <th>Location</th>

                    <th>Duration</th>

                    <th>Completed on</th>

                    <th>Participants</th>

                    <th>Action</th>

                </tr>

            </thead>

            <tbody>

                <tr
                    v-for="trek in history"
                    :key="trek.id">

                    <td>{{trek.name}}</td>

                    <td>{{trek.location}}</td>

                    <td>{{trek.duration}} Days</td>

                    <td>

                        {{trek.completed_on}}

                    </td>

                    <td>

                        {{trek.participants}}

                    </td>

                    <td>

                         <router-link
                            :to="'/staff/view-trek/'+trek.id"
                            class="btn btn-primary btn-sm me-2">

                            View Details

                        </router-link>

                    </td>

                </tr>

            </tbody>

        </table>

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

            const response=await window.api.getStaffHistory()

            const data=await response.json()

            if(data.success){

                this.history=data.history

            }

        }

        catch(error){

            console.error(error)

            alert("Something went wrong.")

        }

    }

}

})