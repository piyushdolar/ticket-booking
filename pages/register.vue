<template>
    <div class="flex items-center justify-center min-h-screen bg-gray-100">
        <div class="bg-white shadow-lg rounded-lg p-8 w-full max-w-md m-2">
            <h1 class="text-3xl font-bold text-center mb-6">{{ $t('register.title') }}</h1>
            <form @submit.prevent="handleRegister">
                <div class="mb-4">
                    <InputBox id="email" v-model="email" :label="$t('register.emailLabel')" type="email" :placeholder="$t('register.emailLabel')" />
                    <p v-if="errors.email" class="text-red-500 text-sm">{{ errors.email }}</p>
                </div>

                <div class="mb-4">
                    <InputBox id="password" v-model="password" :label="$t('register.passwordLabel')" type="password"
                        :placeholder="$t('register.passwordLabel')" />
                    <p v-if="errors.password" class="text-red-500 text-sm">{{ errors.password }}</p>
                </div>

                <button type="submit" class="w-full bg-blue-600 text-white py-2 rounded-md flex items-center justify-center gap-2"
                    :disabled="isLoading">
                    <Icon v-if="isLoading" name="uil:spinner-alt" class="w-5 h-5 animate-spin" />
                    <Icon v-else name="uil:plus" class="w-5 h-5" />
                    {{ isLoading ? $t('register.loadingButton') : $t('register.submitButton') }}
                </button>

                <p class="text-center mt-4">
                    {{ $t('register.alreadyHaveAccount') }}
                    <a href="/login" class="text-blue-600">{{ $t('register.loginLink') }}</a>
                </p>
            </form>
        </div>
    </div>
</template>

<script setup>
import { z } from 'zod';

const email = ref('');
const password = ref('');
const supabase = useSupabaseClient();
const router = useRouter();
const isLoading = ref(false);

const validationSchema = z.object({
    email: z.string().email('Invalid email address'),
    password: z.string().min(6, 'Password must be at least 6 characters long'),
});

const errors = ref({ email: '', password: '' });

async function handleRegister() {
    // Clear previous errors
    errors.value = { email: '', password: '' };

    // Validate inputs
    const validationResult = validationSchema.safeParse({
        email: email.value,
        password: password.value,
    });

    if (!validationResult.success) {
        validationResult.error.errors.forEach((err) => {
            errors.value[err.path[0]] = err.message;
        });
        return;
    }

    isLoading.value = true; // Set loading state to true
    try {
        // this.$toast.show('Logging in...');
        const { data, error } = await supabase.auth.signUp({
            email: email.value,
            password: password.value,
        });

        if (error) {
            console.error('Registration error:', error.message);
            alert('Registration failed: ' + error.message);
            return;
        }

        // this.$toast.success('Registration successful! Please check your email to confirm your account.');
        console.log('Registration successful:', data);
        router.push('/'); // Redirect to the login page
    } catch (err) {
        console.error('Unexpected error:', err);
        alert('An unexpected error occurred.');
    } finally {
        isLoading.value = false; // Reset loading state
    }
}
</script>