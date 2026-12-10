function addMooSuffixes() {
	var area = document.getElementById("userInput");
	var pieces = area.value.toUpperCase().split(".");
	var updated = [];

	for (var idx = 0; idx < pieces.length; idx++) {
		var chunk = pieces[idx];
		if (chunk.trim() !== "") {
			var tokens = chunk.split(" ");
			tokens[tokens.length - 1] += "-Moo";
			chunk = tokens.join(" ");
		}
		updated.push(chunk);
	}

	area.value = updated.join(".");
}

function toggleFancyStyle() {
	alert("Style option changed!");
	var area = document.getElementById("userInput");
	var fancySelected = document.getElementById("fancyOpt").checked;

	if (fancySelected) {
		area.style.fontWeight = "bold";
		area.style.color = "blue";
		area.style.textDecoration = "underline";
	} else {
		area.style.fontWeight = "normal";
		area.style.color = "";
		area.style.textDecoration = "none";
	}
}

function enlargeText() {
	alert("Hello, world!");
	document.getElementById("userInput").style.fontSize = "24pt";
}