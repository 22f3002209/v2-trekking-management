Vue.component("admin-staff", {

    template: `

    <div>

        <navbar role="admin"></navbar>

        <div class="container mt-4">

            <div class="d-flex justify-content-between align-items-center mb-4">

                <div>

                    <h2 class="text-success">

                        🧭 Manage Trek Staff

                    </h2>

                    <p class="text-muted mb-0">

                        View, manage and update all trek staff members.

                    </p>

                </div>

                <router-link
                    to="/admin/add-staff"
                    class="btn btn-success">

                    + Add Staff

                </router-link>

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
                                v-for="staff in staffList"
                                :key="staff.id">

                                <td>

                                    {{ staff.id }}

                                </td>

                                <td>

                                    {{ staff.name }}

                                </td>

                                <td>

                                    {{ staff.email }}

                                </td>

                                <td>

                                    {{ staff.contact }}

                                </td>

                                <td>

                                    <span
                                        v-if="staff.is_active"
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
                                        :to="'/admin/view-staff/' + staff.id"
                                        class="btn btn-sm btn-primary me-2">

                                        View

                                    </router-link>

                                    <router-link
                                        :to="'/admin/edit-staff/' + staff.id"
                                        class="btn btn-sm btn-warning me-2">

                                        Edit

                                    </router-link>

                                    <button
                                        class="btn btn-sm"
                                        :class="staff.is_active ? 'btn-danger' : 'btn-success'"
                                        @click="toggleStatus(staff.id)">

                                        {{ staff.is_active ? "Deactivate" : "Activate" }}

                                    </button>

                                </td>

                            </tr>

                            <tr
                                v-if="staffList.length === 0">

                                <td
                                    colspan="6"
                                    class="text-center text-muted">

                                    No staff members found.

                                </td>

                            </tr>

                        </tbody>

                    </table>

                </div>

            </div>

        </div>

    </div>

    `,

    data() {

        return {

            staffList: []

        }

    },

    mounted() {

        this.loadStaff()

    },

    methods: {

        async loadStaff() {

            try {

                const response = await window.api.getAllStaff()

                const data = await response.json()

                if (data.success) {

                    this.staffList = data.staff

                }

                else {

                    alert(data.message)

                }

            }

            catch (error) {

                console.error(error)

                alert("Unable to load staff members.")

            }

        },


        async toggleStatus(id) {

            if (!confirm("Are you sure you want to update this staff account?")) {

                return

            }

            try {

                const response = await window.api.toggleStaffStatus(id)

                const data = await response.json()

                alert(data.message)

                this.loadStaff()

            }

            catch (error) {

                console.error(error)

                alert("Something went wrong.")

            }

        }

    }

})