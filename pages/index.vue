<template>
    <div class="pt-16">
        <!-- Hero Section -->
        <section class="bg-cover bg-center h-[500px] flex items-center justify-center text-white text-center"
            style="background-image: url('/train-hero.jpg');">
            <div class="bg-black bg-opacity-60 p-8 rounded-lg max-w-2xl">
                <h1 class="text-5xl font-extrabold">{{ $t('index.heroTitle') }}</h1>
                <p class="mt-4 text-xl">{{ $t('index.heroSubtitle') }}</p>
                <Button :variant="'primary'" :block="false" to="/train-booking" class="mt-6">
                    <Icon name="uil:ticket" class="mr-2" /> {{ $t('index.bookNowButton') }}
                </Button>
            </div>
        </section>

        <!-- Features Section -->
        <section class="py-16 bg-gray-100">
            <div class="container mx-auto text-center">
                <h2 class="text-4xl font-bold">{{ $t('index.servicesTitle') }}</h2>
                <p class="mt-4 text-lg text-gray-600">{{ $t('index.servicesSubtitle') }}</p>
                <div class="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
                    <Card :title="$t('index.trainBookingTitle')" :description="$t('index.trainBookingDescription')" :link="'/trains'" />
                    <Card :title="$t('index.privateToursTitle')" :description="$t('index.privateToursDescription')" :link="'/tours'" />
                    <Card :title="$t('index.vanServiceTitle')" :description="$t('index.vanServiceDescription')" :link="'/van-service'" />
                </div>
            </div>
        </section>
    </div>
</template>

<script setup>
import Card from '~/components/Card.vue'
import Button from '~/components/Button.vue'

const navigateTo = (link) => {
    window.location.href = link
}
</script>