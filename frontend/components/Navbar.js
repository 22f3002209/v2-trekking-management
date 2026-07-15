Vue.component("navbar", {

    props: ["role"],

    methods: {

        async logout() {

            try {

                const response = await window.api.logout()

                const data = await response.json()

                if (data.success) {

                    this.$router.push("/")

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

    },

    template: `

    <nav class="navbar navbar-expand-lg navbar-dark bg-success">

        <div class="container">

            <router-link
                class="navbar-brand"
                to="/"
            >

                🏔️ TrekMate

            </router-link>

            <button
                class="navbar-toggler"
                type="button"
                data-bs-toggle="collapse"
                data-bs-target="#navbarNav"
            >

                <span class="navbar-toggler-icon"></span>

            </button>

            <div
                class="collapse navbar-collapse"
                id="navbarNav"
            >

                <ul class="navbar-nav ms-auto">

                    <!-- Public -->

                    <template v-if="!role">

                        <li class="nav-item">

                            <router-link
                                class="nav-link"
                                to="/admin-login">

                                Admin

                            </router-link>

                        </li>

                        <li class="nav-item">

                            <router-link
                                class="nav-link"
                                to="/staff-login">

                                Staff

                            </router-link>

                        </li>

                        <li class="nav-item">

                            <router-link
                                class="nav-link"
                                to="/register">

                                Register

                            </router-link>

                        </li>

                        <li class="nav-item">

                            <router-link
                                class="btn btn-light text-success ms-2"
                                to="/trekker-login">

                                Trekker Login

                            </router-link>

                        </li>

                    </template>


                    <!-- Admin -->

                    <template v-if="role=='admin'">

                        <li class="nav-item">
                            <router-link class="nav-link" to="/admin/dashboard">
                                Dashboard
                            </router-link>
                        </li>

                        <li class="nav-item">
                            <router-link class="nav-link" to="/admin/treks">
                                Treks
                            </router-link>
                        </li>

                        <li class="nav-item">
                            <router-link class="nav-link" to="/admin/staff">
                                Staff
                            </router-link>
                        </li>

                        <li class="nav-item">
                            <router-link class="nav-link" to="/admin/users">
                                Users
                            </router-link>
                        </li>

                        <li class="nav-item">
                            <router-link class="nav-link" to="/admin/search">
                                Search
                            </router-link>
                        </li>

                        <li class="nav-item">

                            <a
                                class="nav-link"
                                href="#"
                                @click.prevent="logout"
                            >
                                Logout
                            </a>

                        </li>

                    </template>


                    <!-- Staff -->

                    <template v-if="role=='staff'">

                        <li class="nav-item">
                            <router-link class="nav-link" to="/staff/dashboard">
                                Dashboard
                            </router-link>
                        </li>

                        <li>
                            <router-link class="nav-link" to="/staff/history">
                                History
                            </router-link>
                        </li>

                        <li class="nav-item">

                            <a
                                class="nav-link"
                                href="#"
                                @click.prevent="logout"
                            >
                                Logout
                            </a>

                        </li>

                    </template>


                    <!-- Trekker -->

                    <template v-if="role=='trekker'">

                        <li class="nav-item">
                            <router-link class="nav-link" to="/trekker/dashboard">
                                Dashboard
                            </router-link>
                        </li>
                        
                        <li class="nav-item">
                            <router-link class="nav-link" to="/trekker/profile">
                                Profile
                            </router-link>
                        </li>

                        <li class="nav-item">
                            <router-link class="nav-link" to="/trekker/history">
                                History
                            </router-link>
                        </li>

                        <li class="nav-item">

                            <a
                                class="nav-link"
                                href="#"
                                @click.prevent="logout"
                            >
                                Logout
                            </a>

                        </li>

                    </template>

                </ul>

            </div>

        </div>

    </nav>

    `
})