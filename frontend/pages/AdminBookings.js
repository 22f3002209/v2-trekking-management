Vue.component("admin-bookings", {

    template: `

    <div>

        <navbar role="admin"></navbar>

        <div class="container mt-4">

            <div class="mb-4">

                <h2 class="text-success">

                    📋 Booking Records

                </h2>

                <p class="text-muted">

                    View all trek booking records.

                </p>

            </div>

            <div class="card shadow">

                <div class="card-body table-responsive">

                    <table class="table table-hover align-middle">

                        <thead class="table-success">

                            <tr>

                                <th>ID</th>

                                <th>Trekker</th>

                                <th>Trek</th>

                                <th>Booking Date</th>

                                <th>Status</th>

                                <th>Payment</th>

                                <th>Action</th>

                            </tr>

                        </thead>

                        <tbody>

                            <tr
                                v-for="booking in bookings"
                                :key="booking.id">

                                <td>

                                    {{ booking.id }}

                                </td>

                                <td>

                                    {{ booking.trekker_name }}

                                </td>

                                <td>

                                    {{ booking.trek_name }}

                                </td>

                                <td>

                                    {{ booking.booking_date }}

                                </td>

                                <td>

                                    <span
                                        class="badge"
                                        :class="{

                                            'bg-success':booking.status==='Booked',

                                            'bg-danger':booking.status==='Cancelled',

                                            'bg-primary':booking.status==='Completed'

                                        }">

                                        {{ booking.status }}

                                    </span>

                                </td>

                                <td>

                                    <span
                                        class="badge"
                                        :class="{

                                            'bg-success':booking.payment_status==='Paid',

                                            'bg-warning text-dark':booking.payment_status==='Pending'

                                        }">

                                        {{ booking.payment_status }}

                                    </span>

                                </td>

                                <td>

                                    <router-link
                                        v-if="booking.status!='Cancelled'"
                                        :to="'/admin/view-booking/'+booking.id"
                                        class="btn btn-primary btn-sm">

                                        View

                                    </router-link>

                                    <span
                                        v-else
                                        class="text-muted">

                                        -

                                    </span>

                                </td>

                            </tr>

                            <tr
                                v-if="bookings.length===0">

                                <td
                                    colspan="7"
                                    class="text-center text-muted">

                                    No bookings found.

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

            bookings:[]

        }

    },

    mounted(){

        this.loadBookings()

    },

    methods:{

        async loadBookings(){

            try{

                const response = await window.api.getAllBookings()

                const data = await response.json()

                if(data.success){

                    this.bookings=data.bookings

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