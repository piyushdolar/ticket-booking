<template>
    <UContainer class="py-10 max-w-2xl mx-auto">
        <UCard class="shadow-xl border border-gray-200 dark:border-gray-700">
            <div class="flex flex-col gap-4">
                <div class="flex items-center gap-3 mb-2">
                    <UIcon name="mdi:scale-balance" class="text-primary size-8" />
                    <h1 class="text-3xl font-bold text-gray-900 dark:text-white">Terms of Service</h1>
                </div>
                <USeparator />
                <section class="space-y-6 text-gray-700 dark:text-gray-200 text-base leading-relaxed">
                    <div>
                        <h2 class="text-xl font-semibold mb-2">1. Introduction</h2>
                        <p>
                            Welcome to our ticket booking platform. By accessing or using our services, you agree to
                            these Terms of Service. Please read them carefully.
                        </p>
                    </div>
                    <div>
                        <h2 class="text-xl font-semibold mb-2">2. User Account</h2>
                        <ul class="list-disc pl-6 space-y-1">
                            <li>You must provide accurate and complete information when creating an account.</li>
                            <li>
                                You are responsible for maintaining the confidentiality of your account credentials.
                            </li>
                            <li>Notify us immediately of any unauthorized use of your account.</li>
                        </ul>
                    </div>
                    <div>
                        <h2 class="text-xl font-semibold mb-2">3. Booking Policy</h2>
                        <ul class="list-disc pl-6 space-y-1">
                            <li>All bookings are subject to availability and confirmation.</li>
                            <li>We reserve the right to refuse or cancel bookings at our discretion.</li>
                            <li>Tickets are for personal use only and may not be resold or transferred.</li>
                        </ul>
                    </div>
                    <div>
                        <h2 class="text-xl font-semibold mb-2">4. Prohibited Conduct</h2>
                        <ul class="list-disc pl-6 space-y-1">
                            <li>Do not use our platform for unlawful or fraudulent activities.</li>
                            <li>Do not attempt to disrupt or compromise the security of our services.</li>
                            <li>Respect the rights and privacy of other users.</li>
                        </ul>
                    </div>
                    <div>
                        <h2 class="text-xl font-semibold mb-2">5. Limitation of Liability</h2>
                        <p>
                            We are not liable for any indirect, incidental, or consequential damages arising from your
                            use of our services. Our total liability is limited to the amount paid for your booking.
                        </p>
                    </div>
                    <div>
                        <h2 class="text-xl font-semibold mb-2">6. Changes to Terms</h2>
                        <p>
                            We may update these Terms of Service at any time. Continued use of our platform constitutes
                            acceptance of the revised terms.
                        </p>
                    </div>
                </section>
                <UAlert color="primary" variant="soft" class="mt-6">
                    <template #title>
                        <span class="font-semibold">Questions?</span>
                    </template>
                    <template #description>
                        For any questions about our Terms of Service, please
                        <NuxtLink to="/contact-us" class="underline text-primary">contact us</NuxtLink>.
                    </template>
                    <template #icon>
                        <UIcon name="lucide:help-circle" />
                    </template>
                </UAlert>
            </div>
        </UCard>
    </UContainer>
</template>

<script lang="ts" setup></script>

<style></style>
