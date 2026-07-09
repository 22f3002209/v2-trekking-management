Vue.component("admin-reports", {

    template: `

    <div>

        <navbar role="admin"></navbar>

        <div class="container mt-4">

            <div class="mb-4">

                <h2 class="text-success">

                    📊 Reports & Statistics

                </h2>

                <p class="text-muted">

                    Overview of trekking activities and system statistics.

                </p>

            </div>


            <!-- Statistics Cards -->

            <div class="row g-4">

                <div class="col-md-3">

                    <div class="card shadow text-center">

                        <div class="card-body">

                            <h1>🏔️</h1>

                            <h5>Total Treks</h5>

                            <h2 class="text-success">

                                {{ reports.total_treks }}

                            </h2>

                        </div>

                    </div>

                </div>

                <div class="col-md-3">

                    <div class="card shadow text-center">

                        <div class="card-body">

                            <h1>🧭</h1>

                            <h5>Total Staff</h5>

                            <h2 class="text-success">

                                {{ reports.total_staff }}

                            </h2>

                        </div>

                    </div>

                </div>

                <div class="col-md-3">

                    <div class="card shadow text-center">

                        <div class="card-body">

                            <h1>🥾</h1>

                            <h5>Total Trekkers</h5>

                            <h2 class="text-success">

                                {{ reports.total_trekkers }}

                            </h2>

                        </div>

                    </div>

                </div>

                <div class="col-md-3">

                    <div class="card shadow text-center">

                        <div class="card-body">

                            <h1>📋</h1>

                            <h5>Total Bookings</h5>

                            <h2 class="text-success">

                                {{ reports.total_bookings }}

                            </h2>

                        </div>

                    </div>

                </div>

            </div>


            <!-- Additional Statistics -->

            <div class="row g-4 mt-2">

                <div class="col-md-3">

                    <div class="card shadow text-center">

                        <div class="card-body">

                            <h5>Completed Treks</h5>

                            <h2 class="text-primary">

                                {{ reports.completed_treks }}

                            </h2>

                        </div>

                    </div>

                </div>

                <div class="col-md-3">

                    <div class="card shadow text-center">

                        <div class="card-body">

                            <h5>Open Treks</h5>

                            <h2 class="text-success">

                                {{ reports.open_treks }}

                            </h2>

                        </div>

                    </div>

                </div>

                <div class="col-md-3">

                    <div class="card shadow text-center">

                        <div class="card-body">

                            <h5>Cancelled Bookings</h5>

                            <h2 class="text-danger">

                                {{ reports.cancelled_bookings }}

                            </h2>

                        </div>

                    </div>

                </div>

                <div class="col-md-3">

                    <div class="card shadow text-center">

                        <div class="card-body">

                            <h5>Completed Bookings</h5>

                            <h2 class="text-primary">

                                {{ reports.completed_bookings }}

                            </h2>

                        </div>

                    </div>

                </div>

            </div>


            <!-- Popular Trek -->

            <div class="card shadow mt-4">

                <div class="card-header bg-success text-white">

                    <h5 class="mb-0">

                        ⭐ Most Popular Trek

                    </h5>

                </div>

                <div class="card-body text-center">

                    <h3 class="text-success">

                        {{ reports.popular_trek }}

                    </h3>

                </div>

            </div>

        </div>

    </div>

    `,

    data(){

        return{

            reports:{}

        }

    },

    mounted(){

        this.loadReports()

    },

    methods:{

        async loadReports(){

            try{

                const response = await window.api.getReports()

                const data = await response.json()

                if(data.success){

                    this.reports = data.reports

                }

                else{

                    alert(data.message)

                }

            }

            catch(error){

                console.error(error)

                alert("Something went wrong.")

            }

        }

    }

})