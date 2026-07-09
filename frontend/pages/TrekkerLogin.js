Vue.component("trekker-login", {

    template: `

    <div>

        <navbar></navbar>

        <div class="container mt-5">

            <div class="row justify-content-center">

                <div class="col-md-5">

                    <div class="card shadow">

                        <div class="card-header bg-success text-white text-center">

                            <h3>Trekker Login</h3>

                        </div>

                        <div class="card-body">

                            <div class="mb-3">

                                <label class="form-label">
                                    Email
                                </label>

                                <input
                                    type="email"
                                    class="form-control"
                                    v-model="user.email"
                                >

                            </div>

                            <div class="mb-3">

                                <label class="form-label">
                                    Password
                                </label>

                                <input
                                    type="password"
                                    class="form-control"
                                    v-model="user.password"
                                >

                            </div>

                            <button
                                class="btn btn-success w-100"
                                @click="login"
                            >

                                Login

                            </button>

                            <div class="text-center mt-3">

                                <router-link to="/register">
                                    Don't have an account? Register
                                </router-link>

                            </div>

                        </div>

                    </div>

                </div>

            </div>

        </div>

    </div>

    `,

    data() {

        return {

            user: {

                email: "",

                password: ""

            }

        }

    },

    methods: {

        async login() {

            try {

                const response = await window.api.login(this.user)

                const data = await response.json()

                if (!data.success) {

                    alert(data.message)
                    return

                }

                if (data.role !== "trekker") {

                    alert("Invalid Trekker Credentials.")
                    await window.api.logout()
                    return

                }

                this.$router.push("/trekker/dashboard")

            }

            catch (error) {

                console.error(error)
                alert("Something went wrong.")

            }

        }

    }

})