export class DemoPage {
  constructor(page) {
    this.page = page;

    this.firstNameField = this.page.getByRole("textbox", {
      name: "First Name:",
    });
    this.lastNameField = this.page.getByRole("textbox", {
      name: "Last Name:",
    });
    this.businessEmailField = this.page.getByRole("textbox", {
      name: "Business Email:",
    });
    this.companyNameField = this.page.getByRole("textbox", {
      name: "Company Name:",
    });
    this.phoneNumberField = this.page.getByRole("textbox", {
      name: "Phone Number:",
    });
    this.jobTitleField = this.page.getByRole("textbox", {
      name: "Job Title:",
    });
    this.howDidYouHearField = this.page.getByRole("textbox", {
      name: "How did you hear about us?",
    });

    this.submitButton = this.page.getByRole("button", { name: "Submit" });
  }

  async submitDemo(
    firstName = "",
    lastName = "",
    email = "",
    company = "",
    phone = "",
    jobTitle = "",
    howDidYouHear = "",
  ) {
    await this.firstNameField.fill(firstName);
    await this.lastNameField.fill(lastName);
    await this.businessEmailField.fill(email);
    await this.companyNameField.fill(company);
    await this.phoneNumberField.fill(phone);
    await this.jobTitleField.fill(jobTitle);
    await this.howDidYouHearField.fill(howDidYouHear);
    await this.submitButton.click();
  }
}
