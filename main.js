function toggle(element, className) {
	let classes = element.classList;
	classes.contains(className)
		? classes.remove(className)
		: classes.add(className);
}
let leds = document.querySelectorAll(".led");

leds.forEach((led) => {
	led.addEventListener("click" , (event) => {
		let element = event.target;
		toggle(element, "on");
	});
});