<script>
	const themeToggle = document.getElementById('theme-toggle');
	const htmlElement = document.documentElement;

	themeToggle?.addEventListener('change', (event) => {
		htmlElement.setAttribute('data-bs-theme', event.target.checked ? 'dark' : 'light');
	});
</script>
