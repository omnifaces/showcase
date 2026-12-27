var functions = {
	scrollTo: function(idOrElement) {
		$element = (typeof idOrElement === "string") ? $("#" + idOrElement) : $(idOrElement);
		if ($element.length) {
			$([document.documentElement, document.body]).animate({ scrollTop: $element.offset().top }, 500);
		}
		else if (typeof idOrElement === "string") {
			$(document).off("pfAjaxComplete.scrollTo").one("pfAjaxComplete.scrollTo", function() {
				if (document.getElementById(idOrElement)) {
					functions.scrollTo(idOrElement);
				}
			});
		}
	}
}
