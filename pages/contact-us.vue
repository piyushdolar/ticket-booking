<template>
    <div>
        <UContainer class="py-12 px-4 sm:px-8 max-w-2xl mx-auto">
            <UCard>
                <template #header>
                    <h1 class="text-3xl sm:text-4xl font-bold text-center">Contact Us</h1>
                </template>
                <p class="text-center text-gray-400 dark:text-gray-300 mb-8">
                    Have questions, feedback, or need help? Reach out to our team and we’ll get back to you as soon as
                    possible.
                </p>
                <div class="flex flex-col md:flex-row gap-8 items-start">
                    <div class="flex-1">
                        <form class="space-y-6">
                            <div>
                                <label for="name" class="block font-medium mb-1"
                                    >Your Name<span class="text-primary-500">*</span></label
                                >
                                <UInput
                                    id="name"
                                    name="name"
                                    type="text"
                                    placeholder="Enter your name"
                                    class="w-full"
                                    required
                                    icon="i-heroicons-user"
                                    size="lg" />
                            </div>
                            <div>
                                <label for="email" class="block font-medium mb-1"
                                    >Email Address<span class="text-primary-500">*</span></label
                                >
                                <UInput
                                    id="email"
                                    name="email"
                                    type="email"
                                    placeholder="you@email.com"
                                    class="w-full"
                                    required
                                    icon="i-heroicons-envelope"
                                    size="lg" />
                            </div>
                            <div>
                                <label for="message" class="block font-medium mb-1"
                                    >Message<span class="text-primary-500">*</span></label
                                >
                                <UTextarea
                                    id="message"
                                    name="message"
                                    placeholder="How can we help you?"
                                    class="w-full"
                                    required
                                    size="lg" />
                            </div>
                            <div class="flex justify-center">
                                <UButton type="submit" color="primary" size="xl" class="px-10 shadow-lg"
                                    >Send Message</UButton
                                >
                            </div>
                        </form>
                    </div>
                    <div class="flex-1 flex flex-col items-center justify-center text-center gap-6">
                        <div class="bg-primary-100 dark:bg-primary-900/60 rounded-xl p-6 w-full">
                            <Icon name="i-heroicons-phone" class="text-primary-500 text-3xl mb-2" />
                            <div class="font-semibold text-lg">Customer Support</div>
                            <div class="text-gray-500 dark:text-gray-300">+856 20 1234 5678</div>
                        </div>
                        <div class="bg-primary-100 dark:bg-primary-900/60 rounded-xl p-6 w-full">
                            <Icon name="i-heroicons-envelope" class="text-primary-500 text-3xl mb-2" />
                            <div class="font-semibold text-lg">Email</div>
                            <a href="mailto:support@laosticket.com" class="text-primary-500 underline"
                                >support@laosticket.com</a
                            >
                        </div>
                        <div class="bg-primary-100 dark:bg-primary-900/60 rounded-xl p-6 w-full">
                            <Icon name="i-heroicons-map-pin" class="text-primary-500 text-3xl mb-2" />
                            <div class="font-semibold text-lg">Office</div>
                            <div class="text-gray-500 dark:text-gray-300">Vientiane, Laos</div>
                        </div>
                    </div>
                </div>
            </UCard>
        </UContainer>
    </div>
</template>

<script lang="ts" setup></script>

<style></style>
