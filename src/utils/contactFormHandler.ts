import type { FormEvent } from "react";

type FormSubmitResult = {
    ok: boolean;
    message: string;
};

const REQUIRED_FIELDS = ["fullName", "companyName", "email", "phone", "productInterest", "requirements"] as const;
const ALLOWED_PRODUCTS = [
    "Industrial Steel Castings",
    "Precision Machined Parts",
    "Heavy Equipment Assembly",
    "Custom Component Engineering",
] as const;

export function validateContactForm(form: HTMLFormElement): boolean {
    if (!form.checkValidity()) {
        window.alert("Form is not valid.");
        window.location.reload();
        return false;
    }

    const formData = new FormData(form);

    for (const field of REQUIRED_FIELDS) {
        const value = String(formData.get(field) ?? "").trim();
        if (!value) {
            window.alert("Form is not valid.");
            window.location.reload();
            return false;
        }
    }

    const productInterest = String(formData.get("productInterest") ?? "").trim();
    if (!ALLOWED_PRODUCTS.includes(productInterest as any)) {
        window.alert("Form is not valid.");
        window.location.reload();
        return false;
    }

    return true;
}

export function submitContactForm(form: HTMLFormElement): FormSubmitResult {
    const formData = new FormData(form);
    const values = Object.fromEntries(formData.entries());

    // TODO
    
    console.log("Contact form submission", values);

    // return {
    //     ok: false,
    //     message: "Failed to submit compliance request. Please try again later.",
    // };

    return {
        ok: true,
        message: "Thank you for your submission. Our engineering team typically responds within 12 business hours.",
    };
}

export function handleContactForm(event: FormEvent<HTMLFormElement>): FormSubmitResult {
    event.preventDefault();

    if (!validateContactForm(event.currentTarget)) {
        return {
            ok: false,
            message: "Your form submission is not valid. Please check the required fields and try again.",
        };
    }

    return submitContactForm(event.currentTarget);
}