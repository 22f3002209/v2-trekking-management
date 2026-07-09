Vue.component("home-page", {

    template: `

    <div>

        <navbar></navbar>

        <!-- Hero Section -->

        <section class="py-5">

            <div class="container text-center">

                <h1 class="display-3 fw-bold text-success">

                    Explore. Trek. Conquer.

                </h1>

                <p class="lead text-muted mt-3">

                    Manage treks, guide adventurers,
                    and discover breathtaking destinations
                    through one powerful platform.

                </p>

                <div class="mt-4">

                    <router-link
                        to="/register"
                        class="btn btn-success btn-lg me-2">

                        Start Your Journey

                    </router-link>

                    <router-link
                        to="/trekker-login"
                        class="btn btn-outline-success btn-lg">

                        Login

                    </router-link>

                </div>

            </div>

        </section>


        <!-- Features -->

        <section class="container py-4">

            <div class="row g-4">

                <div class="col-md-4">

                    <div class="card border-0 shadow-sm h-100">

                        <div class="card-body text-center">

                            <h2>🥾</h2>

                            <h4>Book Treks</h4>

                            <p class="text-muted">

                                Discover and book exciting treks
                                across multiple locations.

                            </p>

                        </div>

                    </div>

                </div>


                <div class="col-md-4">

                    <div class="card border-0 shadow-sm h-100">

                        <div class="card-body text-center">

                            <h2>🧭</h2>

                            <h4>Expert Guides</h4>

                            <p class="text-muted">

                                Trek staff manage and guide
                                participants through every journey.

                            </p>

                        </div>

                    </div>

                </div>


                <div class="col-md-4">

                    <div class="card border-0 shadow-sm h-100">

                        <div class="card-body text-center">

                            <h2>🏔️</h2>

                            <h4>Trek History</h4>

                            <p class="text-muted">

                                Track completed treks and maintain
                                your adventure history.

                            </p>

                        </div>

                    </div>

                </div>

            </div>

        </section>

    </div>

    `

})