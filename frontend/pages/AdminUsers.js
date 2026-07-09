Vue.component("admin-users", {

    template: `

    <div>

        <navbar role="admin"></navbar>

        <div class="container mt-4">

            <div class="mb-4">

                <h2 class="text-success">

                    🥾 Manage Trekkers

                </h2>

                <p class="text-muted">

                    View and manage all registered trekkers.

                </p>

            </div>

            <div class="card shadow">

                <div class="card-body table-responsive">

                    <table class="table table-hover align-middle">

                        <thead class="table-success">

                            <tr>

                                <th>ID</th>

                                <th>Name</th>

                                <th>Email</th>

                                <th>Contact</th>

                                <th>Status</th>

                                <th class="text-center">

                                    Actions

                                </th>

                            </tr>

                        </thead>

                        <tbody>

                            <tr
                                v-for="user in users"
                                :key="user.id">

                                <td>

                                    {{ user.id }}

                                </td>

                                <td>

                                    {{ user.name }}

                                </td>

                                <td>

                                    {{ user.email }}

                                </td>

                                <td>

                                    {{ user.contact }}

                                </td>

                                <td>

                                    <span
                                        v-if="user.is_active"
                                        class="badge bg-success">

                                        Active

                                    </span>

                                    <span
                                        v-else
                                        class="badge bg-danger">

                                        Inactive

                                    </span>

                                </td>

                                <td class="text-center">

                                    <router-link
                                        :to="'/admin/view-user/' + user.id"
                                        class="btn btn-primary btn-sm me-2">

                                        View

                                    </router-link>

                                    <button
                                        class="btn btn-sm"
                                        :class="user.is_active ? 'btn-danger' : 'btn-success'"
                                        @click="toggleStatus(user.id)">

                                        {{ user.is_active ? "Deactivate" : "Activate" }}

                                    </button>

                                </td>

                            </tr>

                            <tr v-if="users.length===0">

                                <td
                                    colspan="6"
                                    class="text-center text-muted">

                                    No trekkers found.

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

            users:[]

        }

    },

    mounted(){

        this.loadUsers()

    },

    methods:{

        async loadUsers(){

            try{

                const response = await window.api.getAllUsers()

                const data = await response.json()

                if(data.success){

                    this.users = data.users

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

        async toggleStatus(id){

            if(!confirm("Are you sure you want to update this user?")){

                return

            }

            try{

                const response = await window.api.toggleUserStatus(id)

                const data = await response.json()

                alert(data.message)

                this.loadUsers()

            }

            catch(error){

                console.error(error)

                alert("Something went wrong.")

            }

        }

    }

})