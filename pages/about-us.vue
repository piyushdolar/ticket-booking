<template>
  <div class="mx-auto max-w-4xl px-4 py-8">
    <section class="mx-auto max-w-4xl px-4 py-12 sm:px-8">
      <h1 class="mb-4 text-center text-3xl font-bold sm:text-4xl">About Us</h1>
      <p class="mb-8 text-center text-lg text-gray-400 dark:text-gray-300">
        Welcome to Laos Ticket! We make booking train and bus tickets in Laos
        fast, easy, and secure. Our mission is to connect travelers with the
        best routes and prices, all in one modern, user-friendly platform.
      </p>
      <div class="mb-12 grid grid-cols-1 gap-8 md:grid-cols-2">
        <div
          class="flex flex-col items-center rounded-xl bg-white/80 p-6 shadow dark:bg-gray-900/80"
        >
          <Icon
            name="i-heroicons-rocket-launch"
            class="text-primary-500 mb-2 text-4xl"
          />
          <h2 class="mb-2 text-xl font-semibold">Our Mission</h2>
          <p class="text-center text-gray-500 dark:text-gray-300">
            To empower travelers in Laos and Southeast Asia with seamless,
            reliable, and affordable ticket booking for trains and buses.
          </p>
        </div>
        <div
          class="flex flex-col items-center rounded-xl bg-white/80 p-6 shadow dark:bg-gray-900/80"
        >
          <Icon
            name="i-heroicons-sparkles"
            class="text-primary-500 mb-2 text-4xl"
          />
          <h2 class="mb-2 text-xl font-semibold">Why Choose Us?</h2>
          <ul
            class="list-inside list-disc text-left text-gray-500 dark:text-gray-300"
          >
            <li>Modern, easy-to-use interface</li>
            <li>Trusted by thousands of travelers</li>
            <li>Secure payment & instant confirmation</li>
            <li>24/7 customer support</li>
            <li>Best prices for Laos routes</li>
          </ul>
        </div>
      </div>
      <div class="mb-12">
        <h2 class="mb-4 text-center text-2xl font-semibold">Meet Our Team</h2>
        <div class="flex flex-wrap justify-center gap-8">
          <div
            class="flex w-56 flex-col items-center rounded-xl bg-white/80 p-4 shadow dark:bg-gray-900/80"
          >
            <img
              src="https://randomuser.me/api/portraits/men/32.jpg"
              alt="Team member"
              class="border-primary-500 mb-2 h-20 w-20 rounded-full border-4"
            />
            <span class="font-semibold">Team 1</span>
            <span class="text-sm text-gray-500 dark:text-gray-300">
              Founder & Lead Developer
            </span>
          </div>
          <div
            class="flex w-56 flex-col items-center rounded-xl bg-white/80 p-4 shadow dark:bg-gray-900/80"
          >
            <img
              src="https://randomuser.me/api/portraits/women/44.jpg"
              alt="Team member"
              class="border-primary-500 mb-2 h-20 w-20 rounded-full border-4"
            />
            <span class="font-semibold">Team 2</span>
            <span class="text-sm text-gray-500 dark:text-gray-300">
              Operations Manager
            </span>
          </div>
        </div>
      </div>
      <div
        class="bg-primary-100 dark:bg-primary-900/60 rounded-xl p-8 text-center"
      >
        <h2 class="mb-2 text-2xl font-semibold">
          Ready to book your next journey?
        </h2>
        <p class="mb-4 text-gray-700 dark:text-gray-200">
          Start searching for train and bus tickets now and experience the
          easiest way to travel in Laos!
        </p>
        <NuxtLink
          to="/"
          class="bg-primary-500 hover:bg-primary-600 inline-block rounded-lg px-6 py-3 font-semibold text-white transition"
        >
          Book Tickets
        </NuxtLink>
      </div>
    </section>
  </div>
</template>
