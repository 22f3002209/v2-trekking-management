Vue.component("trekker-bookings", {

    template: `

    <div>

        <navbar role="trekker"></navbar>

        <div class="container mt-4">

            <div class="mb-4">

                <h2 class="text-success">

                    📋 My Bookings

                </h2>

                <p class="text-muted">

                    View and manage your trek bookings.

                </p>

            </div>

            <div class="card shadow">

                <div class="card-body table-responsive">

                    <table class="table table-hover">

                        <thead class="table-success">

                            <tr>

                                <th>ID</th>

                                <th>Trek</th>

                                <th>Location</th>

                                <th>Booking Date</th>

                                <th>Booking Status</th>

                                <th>Trek Status</th>

                                <th>Action</th>

                            </tr>

                        </thead>

                        <tbody>

                            <tr
                                v-for="booking in bookings"
                                :key="booking.booking_id">

                                <td>

                                    {{ booking.booking_id }}

                                </td>

                                <td>

                                    {{ booking.trek_name }}

                                </td>

                                <td>

                                    {{ booking.location }}

                                </td>

                                <td>

                                    {{ booking.booking_date }}

                                </td>

                                <td>

                                    <span
                                        class="badge"
                                        :class="{

                                            'bg-success': booking.status=='Booked',

                                            'bg-danger': booking.status=='Cancelled',

                                            'bg-primary': booking.status=='Completed'

                                        }">

                                        {{ booking.status }}

                                    </span>

                                </td>

                                <td>

                                    <span
                                        class="badge"
                                        :class="{

                                            'bg-success': booking.trek_status=='Open',

                                            'bg-warning text-dark': booking.trek_status=='Started',

                                            'bg-info text-dark': booking.trek_status=='Ongoing',

                                            'bg-danger': booking.trek_status=='Closed',

                                            'bg-dark': booking.trek_status=='Completed'

                                        }">

                                        {{ booking.trek_status }}

                                    </span>

                                </td>

                                <td>

                                    <button
                                        v-if="booking.status=='Booked'"
                                        class="btn btn-danger btn-sm"
                                        @click="cancelBooking(booking.booking_id)">

                                        Cancel

                                    </button>

                                    <span
                                        v-else
                                        class="text-muted">

                                        -

                                    </span>

                                </td>

                            </tr>

                            <tr
                                v-if="bookings.length==0">

                                <td
                                    colspan="7"
                                    class="text-center text-muted py-4">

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

            bookings: []

        }

    },

    mounted(){

        this.loadBookings()

    },

    methods:{

        async loadBookings(){

            try{

                const response = await window.api.myBookings()

                const data = await response.json()

                if(data.success){

                    this.bookings = data.bookings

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

        async cancelBooking(id){

            if(!confirm("Do you want to cancel this booking?")){

                return

            }

            try{

                const response = await window.api.cancelBooking(id)

                const data = await response.json()

                alert(data.message)

                if(data.success){

                    this.loadBookings()

                }

            }

            catch(error){

                console.error(error)

                alert("Something went wrong.")

            }

        }

    }

})