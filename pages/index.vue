<template>
    <div class="pt-16">
        <!-- Hero Section -->
        <section class="bg-cover bg-center h-[400px] flex items-center justify-center text-white text-center"
            style="background-image: url('/train-hero.jpg');">
            <div class="bg-black bg-opacity-50 p-6 rounded-lg">
                <h1 class="text-4xl font-bold">Easy & Fast Train Ticket Booking</h1>
                <p class="mt-2 text-lg">Book train tickets, private tours, or van services with ease.</p>
                <NuxtLink to="/trains" class="mt-4 inline-block bg-blue-600 px-6 py-2 rounded-md text-white">Book Now</NuxtLink>
            </div>
        </section>

        <!-- Features Section -->
        <section class="py-12 bg-gray-100">
            <div class="container mx-auto text-center">
                <h2 class="text-3xl font-bold">Our Services</h2>
                <div class="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
                    <div class="p-6 bg-white rounded-lg shadow-md">
                        <h3 class="text-xl font-semibold">Train Ticket Booking</h3>
                        <p class="mt-2">Book train tickets for travel across Laos quickly and conveniently.</p>
                        <NuxtLink to="/trains" class="text-blue-600 mt-3 inline-block">Learn More →</NuxtLink>
                    </div>
                    <div class="p-6 bg-white rounded-lg shadow-md">
                        <h3 class="text-xl font-semibold">Private Tours</h3>
                        <p class="mt-2">Explore Laos with our customized private tour packages.</p>
                        <NuxtLink to="/tours" class="text-blue-600 mt-3 inline-block">Learn More →</NuxtLink>
                    </div>
                    <div class="p-6 bg-white rounded-lg shadow-md">
                        <h3 class="text-xl font-semibold">Van Service</h3>
                        <p class="mt-2">Book a private van from the station to your hotel or vice versa.</p>
                        <NuxtLink to="/van-service" class="text-blue-600 mt-3 inline-block">Learn More →</NuxtLink>
                    </div>
                </div>
            </div>
        </section>
    </div>
</template>