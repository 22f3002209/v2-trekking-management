Vue.component("admin-search", {

    template: `

    <div>

        <navbar role="admin"></navbar>

        <div class="container mt-4">

            <div class="card shadow">

                <div class="card-header bg-success text-white">

                    <h4 class="mb-0">
                        🔍 Search Records
                    </h4>

                </div>

                <div class="card-body">

                    <div class="row">

                        <div class="col-md-10">

                            <input
                                type="text"
                                class="form-control"
                                placeholder="Search Trek, Staff or Trekker by Name or ID"
                                v-model="keyword"
                                @keyup.enter="search"
                            >

                        </div>

                        <div class="col-md-2 d-grid">

                            <button
                                class="btn btn-success"
                                @click="search">

                                Search

                            </button>

                        </div>

                    </div>

                </div>

            </div>


            <!-- Treks -->

            <div
                class="card shadow mt-4"
                v-if="searched">

                <div class="card-header bg-success text-white">

                    <h5 class="mb-0">
                        🏔 Treks
                    </h5>

                </div>

                <div class="card-body table-responsive">

                    <table
                        v-if="treks.length"
                        class="table table-hover">

                        <thead class="table-success">

                            <tr>

                                <th>ID</th>
                                <th>Name</th>
                                <th>Location</th>
                                <th>Difficulty</th>
                                <th>Status</th>
                                <th>Action</th>

                            </tr>

                        </thead>

                        <tbody>

                            <tr
                                v-for="trek in treks"
                                :key="'t'+trek.id">

                                <td>{{ trek.id }}</td>
                                <td>{{ trek.name }}</td>
                                <td>{{ trek.location }}</td>
                                <td>{{ trek.difficulty }}</td>
                                <td>{{ trek.status }}</td>

                                <td>

                                    <router-link
                                        :to="'/admin/view-trek/'+trek.id"
                                        class="btn btn-primary btn-sm">

                                        View

                                    </router-link>

                                </td>

                            </tr>

                        </tbody>

                    </table>

                    <p
                        v-else
                        class="text-muted mb-0">

                        No matching treks found.

                    </p>

                </div>

            </div>


            <!-- Staff -->

            <div
                class="card shadow mt-4"
                v-if="searched">

                <div class="card-header bg-success text-white">

                    <h5 class="mb-0">
                        🧭 Trek Staff
                    </h5>

                </div>

                <div class="card-body table-responsive">

                    <table
                        v-if="staff.length"
                        class="table table-hover">

                        <thead class="table-success">

                            <tr>

                                <th>ID</th>
                                <th>Name</th>
                                <th>Email</th>
                                <th>Experience</th>
                                <th>Status</th>
                                <th>Action</th>

                            </tr>

                        </thead>

                        <tbody>

                            <tr
                                v-for="member in staff"
                                :key="'s'+member.id">

                                <td>{{ member.id }}</td>

                                <td>{{ member.name }}</td>

                                <td>{{ member.email }}</td>

                                <td>{{ member.experience }}</td>

                                <td>

                                    <span
                                        v-if="member.is_active"
                                        class="badge bg-success">

                                        Active

                                    </span>

                                    <span
                                        v-else
                                        class="badge bg-danger">

                                        Inactive

                                    </span>

                                </td>

                                <td>

                                    <router-link
                                        :to="'/admin/view-staff/'+member.id"
                                        class="btn btn-primary btn-sm">

                                        View

                                    </router-link>

                                </td>

                            </tr>

                        </tbody>

                    </table>

                    <p
                        v-else
                        class="text-muted mb-0">

                        No matching staff members found.

                    </p>

                </div>

            </div>


            <!-- Trekkers -->

            <div
                class="card shadow mt-4 mb-4"
                v-if="searched">

                <div class="card-header bg-success text-white">

                    <h5 class="mb-0">
                        🥾 Trekkers
                    </h5>

                </div>

                <div class="card-body table-responsive">

                    <table
                        v-if="trekkers.length"
                        class="table table-hover">

                        <thead class="table-success">

                            <tr>

                                <th>ID</th>
                                <th>Name</th>
                                <th>Email</th>
                                <th>Contact</th>
                                <th>Status</th>
                                <th>Action</th>

                            </tr>

                        </thead>

                        <tbody>

                            <tr
                                v-for="user in trekkers"
                                :key="'u'+user.id">

                                <td>{{ user.id }}</td>

                                <td>{{ user.name }}</td>

                                <td>{{ user.email }}</td>

                                <td>{{ user.contact }}</td>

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

                                <td>

                                    <router-link
                                        :to="'/admin/view-user/'+user.id"
                                        class="btn btn-primary btn-sm">

                                        View

                                    </router-link>

                                </td>

                            </tr>

                        </tbody>

                    </table>

                    <p
                        v-else
                        class="text-muted mb-0">

                        No matching trekkers found.

                    </p>

                </div>

            </div>

        </div>

    </div>

    `,

    data() {

        return {

            keyword: "",

            searched: false,

            treks: [],

            staff: [],

            trekkers: []

        }

    },

    methods: {

        async search() {

            if (!this.keyword.trim()) {

                alert("Enter a keyword.")

                return

            }

            try {

                const response = await window.api.search(this.keyword)

                const data = await response.json()

                if (data.success) {

                    this.searched = true

                    this.treks = data.treks

                    this.staff = data.staff

                    this.trekkers = data.trekkers

                }

                else {

                    alert(data.message)

                }

            }

            catch (error) {

                console.error(error)

                alert("Something went wrong.")

            }

        }

    }

})