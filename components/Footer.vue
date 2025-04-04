<template>
	<footer class="bg-gray-700 text-white py-4">
		<div class="container mx-auto text-center">
			<p class="text-sm">&copy; 2025 LaoTrainBook. All Rights Reserved.</p>
			<div class="mt-4 flex flex-wrap justify-center gap-4">
				<!-- Increased gap from 2 to 4 -->
				<Button :variant="'ghost'" class="text-gray-300 hover:text-white" to="/">
					{{ $t('register.privacyPolicy') }}
				</Button>
				<Button :variant="'ghost'" class="text-gray-300 hover:text-white" to="/">
					{{ $t('register.termsOfService') }}
				</Button>
				<Button :variant="'ghost'" class="text-gray-300 hover:text-white" to="/contact">
					{{ $t('nav.contact') }}
				</Button>
			</div>
		</div>
	</footer>
</template>

<script setup>
	import Button from './Button.vue'

	const navigateTo = link => {
		window.location.href = link
	}
</script>
