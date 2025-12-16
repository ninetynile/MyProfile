export function navUtil() {
	const goToHomePage = async () => {
		window.location.href = "/";
	};

	return {
		goToHomePage,
	};
}
