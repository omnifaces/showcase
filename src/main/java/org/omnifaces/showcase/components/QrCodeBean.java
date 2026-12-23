package org.omnifaces.showcase.components;

import jakarta.enterprise.context.RequestScoped;
import jakarta.inject.Named;
import jakarta.validation.constraints.Size;

@Named
@RequestScoped
public class QrCodeBean {

	@Size(max = 200)
	private String text = "https://showcase.omnifaces.org";

	public String getText() {
		return text;
	}

	public void setText(String text) {
		this.text = text;
	}

}
