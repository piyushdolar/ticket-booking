<template>
    <div class="pt-16">
        <!-- Contact Us Section -->
        <section class="py-16 bg-gray-100">
            <div class="container mx-auto text-center">
                <h1 class="text-5xl font-bold">{{ $t('contact.title') }}</h1>
                <p class="mt-4 text-lg text-gray-600">{{ $t('contact.subtitle') }}</p>
                <form class="mt-8 max-w-lg mx-auto bg-white p-8 rounded-lg shadow-md">
                    <div class="mb-4">
                        <label for="name" class="block text-left text-gray-700 font-bold mb-2">{{ $t('contact.nameLabel') }}</label>
                        <InputBox type="text" id="name" :placeholder="$t('contact.namePlaceholder')" />
                    </div>
                    <div class="mb-4">
                        <label for="email" class="block text-left text-gray-700 font-bold mb-2">{{ $t('contact.emailLabel') }}</label>
                        <InputBox type="email" id="email" :placeholder="$t('contact.emailPlaceholder')" />
                    </div>
                    <div class="mb-4">
                        <label for="message" class="block text-left text-gray-700 font-bold mb-2">{{ $t('contact.messageLabel') }}</label>
                        <InputBox id="message" type="textarea" rows="5" :placeholder="$t('contact.messagePlaceholder')"></InputBox>
                    </div>
                    <Button :variant="'primary'" :block="true" class="mt-4">
                        {{ $t('contact.submitButton') }}
                    </Button>
                </form>
            </div>
        </section>
    </div>
</template>

<script setup>
import Button from '~/components/Button.vue'
</script>