<template>
	<div class="flex items-center justify-center min-h-screen bg-gray-100">
		<div class="bg-white shadow-lg rounded-lg p-8 w-full max-w-md m-2">
			<h1 class="text-3xl font-bold text-center mb-6">{{ $t('login.title') }}</h1>
			<form @submit.prevent="handleLogin">
				<InputBox
					id="email"
					v-model="email"
					:label="$t('login.emailLabel')"
					type="email"
					:placeholder="$t('login.emailLabel')"
					autocomplete="username"
				/>
				<InputBox
					id="password"
					v-model="password"
					:label="$t('login.passwordLabel')"
					type="password"
					:placeholder="$t('login.passwordLabel')"
					autocomplete="current-password"
					class="my-4"
				/>
				<div class="flex justify-center">
					<button type="submit" class="px-8 bg-blue-600 text-white py-2 rounded-md">
						{{ $t('login.submitButton') }}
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
	const email = ref('')
	const password = ref('')
	const supabase = useSupabaseClient()
	const router = useRouter()

	async function handleLogin() {
		try {
			console.log(email, password)
			const { data, error } = await supabase.auth.signInWithPassword({
				email: email.value,
				password: password.value
			})

			if (error) {
				console.error('Login error:', error.message)
				alert('Login failed: ' + error.message)
				return
			}

			console.log('Login successful:', data)
			alert('Login successful!')
			router.push('/') // Redirect to a dashboard or another page
		} catch (err) {
			console.error('Unexpected error:', err)
			alert('An unexpected error occurred.')
		}
	}
</script>
