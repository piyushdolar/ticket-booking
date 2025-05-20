<template>
    <div class="max-w-4xl mx-auto py-8 px-4">
        <section class="max-w-4xl mx-auto py-12 px-4 sm:px-8">
            <h1 class="text-3xl sm:text-4xl font-bold mb-4 text-center">About Us</h1>
            <p class="text-lg text-center mb-8 text-gray-400 dark:text-gray-300">
                Welcome to Laos Ticket! We make booking train and bus tickets in Laos fast, easy, and secure. Our
                mission is to connect travelers with the best routes and prices, all in one modern, user-friendly
                platform.
            </p>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
                <div class="bg-white/80 dark:bg-gray-900/80 rounded-xl shadow p-6 flex flex-col items-center">
                    <Icon name="i-heroicons-rocket-launch" class="text-primary-500 text-4xl mb-2" />
                    <h2 class="font-semibold text-xl mb-2">Our Mission</h2>
                    <p class="text-gray-500 dark:text-gray-300 text-center">
                        To empower travelers in Laos and Southeast Asia with seamless, reliable, and affordable ticket
                        booking for trains and buses.
                    </p>
                </div>
                <div class="bg-white/80 dark:bg-gray-900/80 rounded-xl shadow p-6 flex flex-col items-center">
                    <Icon name="i-heroicons-sparkles" class="text-primary-500 text-4xl mb-2" />
                    <h2 class="font-semibold text-xl mb-2">Why Choose Us?</h2>
                    <ul class="list-disc list-inside text-gray-500 dark:text-gray-300 text-left">
                        <li>Modern, easy-to-use interface</li>
                        <li>Trusted by thousands of travelers</li>
                        <li>Secure payment & instant confirmation</li>
                        <li>24/7 customer support</li>
                        <li>Best prices for Laos routes</li>
                    </ul>
                </div>
            </div>
            <div class="mb-12">
                <h2 class="text-2xl font-semibold mb-4 text-center">Meet Our Team</h2>
                <div class="flex flex-wrap justify-center gap-8">
                    <div class="flex flex-col items-center bg-white/80 dark:bg-gray-900/80 rounded-xl shadow p-4 w-56">
                        <img
                            src="https://randomuser.me/api/portraits/men/32.jpg"
                            alt="Team member"
                            class="w-20 h-20 rounded-full mb-2 border-4 border-primary-500" />
                        <span class="font-semibold">Team 1</span>
                        <span class="text-sm text-gray-500 dark:text-gray-300">Founder & Lead Developer</span>
                    </div>
                    <div class="flex flex-col items-center bg-white/80 dark:bg-gray-900/80 rounded-xl shadow p-4 w-56">
                        <img
                            src="https://randomuser.me/api/portraits/women/44.jpg"
                            alt="Team member"
                            class="w-20 h-20 rounded-full mb-2 border-4 border-primary-500" />
                        <span class="font-semibold">Team 2</span>
                        <span class="text-sm text-gray-500 dark:text-gray-300">Operations Manager</span>
                    </div>
                </div>
            </div>
            <div class="bg-primary-100 dark:bg-primary-900/60 rounded-xl p-8 text-center">
                <h2 class="text-2xl font-semibold mb-2">Ready to book your next journey?</h2>
                <p class="mb-4 text-gray-700 dark:text-gray-200">
                    Start searching for train and bus tickets now and experience the easiest way to travel in Laos!
                </p>
                <NuxtLink
                    to="/"
                    class="inline-block bg-primary-500 hover:bg-primary-600 text-white font-semibold px-6 py-3 rounded-lg transition">
                    Book Tickets
                </NuxtLink>
            </div>
        </section>
    </div>
</template>
