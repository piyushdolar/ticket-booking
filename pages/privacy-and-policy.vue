<template>
    <UContainer class="py-10 max-w-2xl mx-auto">
        <UCard class="shadow-xl border border-gray-200 dark:border-gray-700">
            <div class="flex flex-col gap-4">
                <div class="flex items-center gap-3 mb-2">
                    <UIcon name="mdi:shield-lock-outline" class="text-primary size-8" />
                    <h1 class="text-3xl font-bold text-gray-900 dark:text-white">
                        Privacy Policy & Terms of Ticket Booking
                    </h1>
                </div>
                <USeparator />
                <section class="space-y-6 text-gray-700 dark:text-gray-200 text-base leading-relaxed">
                    <div>
                        <h2 class="text-xl font-semibold mb-2">1. Acceptance of Terms</h2>
                        <p>
                            By booking a ticket through our platform, you agree to comply with and be bound by the
                            following terms and conditions. Please review them carefully before booking.
                        </p>
                    </div>
                    <div>
                        <h2 class="text-xl font-semibold mb-2">2. Booking & Payment</h2>
                        <ul class="list-disc pl-6 space-y-1">
                            <li>All bookings are subject to availability and confirmation.</li>
                            <li>
                                Full payment must be made at the time of booking. We accept secure online payments only.
                            </li>
                            <li>Tickets are non-transferable and non-refundable unless otherwise stated.</li>
                        </ul>
                    </div>
                    <div>
                        <h2 class="text-xl font-semibold mb-2">3. User Responsibilities</h2>
                        <ul class="list-disc pl-6 space-y-1">
                            <li>Provide accurate and complete information during booking.</li>
                            <li>Arrive at the boarding point at least 15 minutes before departure.</li>
                            <li>Carry a valid ID proof matching the booking details.</li>
                        </ul>
                    </div>
                    <div>
                        <h2 class="text-xl font-semibold mb-2">4. Cancellations & Refunds</h2>
                        <ul class="list-disc pl-6 space-y-1">
                            <li>
                                Cancellations are allowed only as per the cancellation policy mentioned at the time of
                                booking.
                            </li>
                            <li>
                                Refunds, if applicable, will be processed to the original payment method within 7-10
                                business days.
                            </li>
                        </ul>
                    </div>
                    <div>
                        <h2 class="text-xl font-semibold mb-2">5. Privacy Policy</h2>
                        <ul class="list-disc pl-6 space-y-1">
                            <li>Your personal information is collected only for booking and communication purposes.</li>
                            <li>
                                We do not share your data with third parties except as required by law or to fulfill
                                your booking.
                            </li>
                            <li>All payment transactions are encrypted and processed securely.</li>
                        </ul>
                    </div>
                    <div>
                        <h2 class="text-xl font-semibold mb-2">6. Changes to Terms</h2>
                        <p>
                            We reserve the right to update these terms and policies at any time. Continued use of our
                            services constitutes acceptance of the revised terms.
                        </p>
                    </div>
                </section>
                <UAlert color="primary" variant="soft" class="mt-6" icon="i-lucide-info">
                    <template #title>
                        <span class="font-semibold">Need Help?</span>
                    </template>
                    <template #description>
                        For any queries regarding our privacy policy or terms, please
                        <NuxtLink to="/contact-us" class="underline text-primary">contact us</NuxtLink>.
                    </template>
                </UAlert>
            </div>
        </UCard>
    </UContainer>
</template>

<script lang="ts" setup></script>

<style></style>
