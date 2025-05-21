<template>
  <div>
    <UContainer class="mx-auto max-w-2xl px-4 py-12 sm:px-8">
      <UCard>
        <template #header>
          <h1 class="text-center text-3xl font-bold sm:text-4xl">Contact Us</h1>
        </template>
        <p class="mb-8 text-center text-gray-400 dark:text-gray-300">
          Have questions, feedback, or need help? Reach out to our team and
          we’ll get back to you as soon as possible.
        </p>
        <div class="flex flex-col items-start gap-8 md:flex-row">
          <div class="flex-1">
            <form class="space-y-6">
              <div>
                <label for="name" class="mb-1 block font-medium">
                  Your Name
                  <span class="text-primary-500">*</span>
                </label>
                <UInput
                  id="name"
                  name="name"
                  type="text"
                  placeholder="Enter your name"
                  class="w-full"
                  required
                  icon="i-heroicons-user"
                  size="lg"
                />
              </div>
              <div>
                <label for="email" class="mb-1 block font-medium">
                  Email Address
                  <span class="text-primary-500">*</span>
                </label>
                <UInput
                  id="email"
                  name="email"
                  type="email"
                  placeholder="you@email.com"
                  class="w-full"
                  required
                  icon="i-heroicons-envelope"
                  size="lg"
                />
              </div>
              <div>
                <label for="message" class="mb-1 block font-medium">
                  Message
                  <span class="text-primary-500">*</span>
                </label>
                <UTextarea
                  id="message"
                  name="message"
                  placeholder="How can we help you?"
                  class="w-full"
                  required
                  size="lg"
                />
              </div>
              <div class="flex justify-center">
                <UButton
                  type="submit"
                  color="primary"
                  size="xl"
                  class="px-10 shadow-lg"
                >
                  Send Message
                </UButton>
              </div>
            </form>
          </div>
          <div
            class="flex flex-1 flex-col items-center justify-center gap-6 text-center"
          >
            <div
              class="bg-primary-100 dark:bg-primary-900/60 w-full rounded-xl p-6"
            >
              <Icon
                name="i-heroicons-phone"
                class="text-primary-500 mb-2 text-3xl"
              />
              <div class="text-lg font-semibold">Customer Support</div>
              <div class="text-gray-500 dark:text-gray-300">
                +856 20 1234 5678
              </div>
            </div>
            <div
              class="bg-primary-100 dark:bg-primary-900/60 w-full rounded-xl p-6"
            >
              <Icon
                name="i-heroicons-envelope"
                class="text-primary-500 mb-2 text-3xl"
              />
              <div class="text-lg font-semibold">Email</div>
              <a
                href="mailto:support@laosticket.com"
                class="text-primary-500 underline"
              >
                support@laosticket.com
              </a>
            </div>
            <div
              class="bg-primary-100 dark:bg-primary-900/60 w-full rounded-xl p-6"
            >
              <Icon
                name="i-heroicons-map-pin"
                class="text-primary-500 mb-2 text-3xl"
              />
              <div class="text-lg font-semibold">Office</div>
              <div class="text-gray-500 dark:text-gray-300">
                Vientiane, Laos
              </div>
            </div>
          </div>
        </div>
      </UCard>
    </UContainer>
  </div>
</template>

<script lang="ts" setup></script>

<style></style>
