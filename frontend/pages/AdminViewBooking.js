Vue.component("admin-view-booking",{

template:`

<div>

    <navbar role="admin"></navbar>

    <div class="container mt-3">

        <div class="card shadow">

            <div class="card-header bg-success text-white">

                <div class="d-flex justify-content-between align-items-center">

                    <h3 class="mb-0">

                        📋 Booking Details

                    </h3>

                    <router-link
                        to="/admin/bookings"
                        class="btn btn-light btn-sm">

                        ← Back

                    </router-link>

                </div>

            </div>

            <div class="card-body">

                <div class="row border-bottom py-2">

                    <div class="col-md-4">

                        <strong>Booking ID</strong>

                    </div>

                    <div class="col-md-8">

                        {{ booking.id }}

                    </div>

                </div>

                <div class="row border-bottom py-2">

                    <div class="col-md-4">

                        <strong>Trekker</strong>

                    </div>

                    <div class="col-md-8">

                        {{ booking.trekker_name }}

                    </div>

                </div>

                <div class="row border-bottom py-2">

                    <div class="col-md-4">

                        <strong>Email</strong>

                    </div>

                    <div class="col-md-8">

                        {{ booking.trekker_email }}

                    </div>

                </div>

                <div class="row border-bottom py-2">

                    <div class="col-md-4">

                        <strong>Contact</strong>

                    </div>

                    <div class="col-md-8">

                        {{ booking.contact }}

                    </div>

                </div>

                <div class="row border-bottom py-2">

                    <div class="col-md-4">

                        <strong>Trek</strong>

                    </div>

                    <div class="col-md-8">

                        {{ booking.trek_name }}

                    </div>

                </div>

                <div class="row border-bottom py-2">

                    <div class="col-md-4">

                        <strong>Location</strong>

                    </div>

                    <div class="col-md-8">

                        {{ booking.location }}

                    </div>

                </div>

                <div class="row border-bottom py-2">

                    <div class="col-md-4">

                        <strong>Difficulty</strong>

                    </div>

                    <div class="col-md-8">

                        {{ booking.difficulty }}

                    </div>

                </div>

                <div class="row border-bottom py-2">

                    <div class="col-md-4">

                        <strong>Duration</strong>

                    </div>

                    <div class="col-md-8">

                        {{ booking.duration }} Days

                    </div>

                </div>

                <div class="row border-bottom py-2">

                    <div class="col-md-4">

                        <strong>Assigned Staff</strong>

                    </div>

                    <div class="col-md-8">

                        {{ booking.staff }}

                    </div>

                </div>

                <div class="row border-bottom py-2">

                    <div class="col-md-4">

                        <strong>Booking Date</strong>

                    </div>

                    <div class="col-md-8">

                        {{ booking.booking_date }}

                    </div>

                </div>

                <div class="row border-bottom py-2">

                    <div class="col-md-4">

                        <strong>Booking Status</strong>

                    </div>

                    <div class="col-md-8">

                        <span
                            class="badge"
                            :class="{
                                'bg-primary': booking.status=='Booked',
                                'bg-danger': booking.status=='Cancelled',
                                'bg-success': booking.status=='Completed'
                            }">

                            {{ booking.status }}

                        </span>

                    </div>

                </div>

                <div class="row py-2">

                    <div class="col-md-4">

                        <strong>Payment Status</strong>

                    </div>

                    <div class="col-md-8">

                        <span
                            class="badge"
                            :class="{
                                'bg-success': booking.payment_status=='Paid',
                                'bg-warning text-dark': booking.payment_status=='Pending'
                            }">

                            {{ booking.payment_status }}

                        </span>

                    </div>

                </div>

            </div>

        </div>

    </div>

</div>

`,

data(){

    return{

        booking:{}

    }

},

mounted(){

    this.loadBooking()

},

methods:{

    async loadBooking(){

        try{

            const response = await window.api.viewBooking(

                this.$route.params.id

            )

            const data = await response.json()

            if(data.success){

                this.booking = data.booking

            }

            else{

                alert(data.message)

                this.$router.push("/admin/bookings")

            }

        }

        catch(error){

            console.error(error)

            alert("Something went wrong.")

        }

    }

}

})