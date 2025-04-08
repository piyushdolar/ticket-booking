<template>
    <div class="flex items-center justify-center min-h-screen bg-gray-100">
        <div class="bg-white shadow-lg rounded-lg p-8 w-full max-w-md m-2">
            <h1 class="text-3xl font-bold text-center mb-6">{{ $t('login.title') }}</h1>
            <form @submit.prevent="handleLogin">
                <InputBox id="email" v-model="email" :label="$t('login.emailLabel')" type="email" :placeholder="$t('login.emailLabel')"
                    autocomplete="username" />
                <InputBox id="password" v-model="password" :label="$t('login.passwordLabel')" type="password" :placeholder="$t('login.passwordLabel')"
                    autocomplete="current-password" class="my-4" />
                <div class="flex justify-center">
                    <button type="submit" class="px-8 bg-blue-600 text-white py-2 rounded-md" :disabled="isLoading">
                        <template v-if="isLoading">
                            <Icon name="uil-spinner" class="animate-spin" />
                        </template>
                        <template v-else>
                            {{ $t('login.submitButton') }}
                        </template>
                    </button>
                </div>

                <p class="text-center mt-4">
                    <a href="#" class="text-blue-600">{{ $t('login.forgotPassword') }}</a>
                </p>
            </form>
        </div>
    </div>
</template>

<script setup>
import { useToastStore } from '@/stores/toast'
import { useAuthStore } from '@/stores/auth';

definePageMeta({
    middleware: 'auth'
})

const authStore = useAuthStore();
const email = ref('');
const password = ref('');
const isLoading = ref(false) // Added loading state
const router = useRouter()
const toast = useToastStore()

async function handleLogin() {
    isLoading.value = true // Start loading
    try {
        await authStore.login(email.value, password.value);
    } catch (err) {
        toast.error(err.message);
    } finally {
        isLoading.value = false // Stop loading
    }
}
</script>