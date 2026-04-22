import type { FormEvent } from "react";

type FormSubmitResult = {
    ok: boolean;
    message: string;
};

const REQUIRED_FIELDS = ["fullName", "company", "email", "requestType", "message"] as const;
const ALLOWED_REQUEST_TYPES = ["Policy Clarification", "Data Retention Query", "Audit Request", "Other Compliance Support"] as const;

export function validateComplianceForm(form: HTMLFormElement): boolean {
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

    const requestType = String(formData.get("requestType") ?? "").trim();
    if (!ALLOWED_REQUEST_TYPES.includes(requestType as any)) {
        window.alert("Form is not valid.");
        window.location.reload();
        return false;
    }

    return true;
}

export function submitComplianceForm(form: HTMLFormElement): FormSubmitResult {
    const formData = new FormData(form);
    const values = Object.fromEntries(formData.entries());

    // TODO
    
    console.log("Compliance form submission", values);
    
    // return {
    //     ok: false,
    //     message: "Failed to submit compliance request. Please try again later.",
    // };

    return {
        ok: true,
        message: "Your compliance request has been received. Our policy team will review it and follow up with next steps within 1 business day.",
    };
}

export function handleComplianceForm(event: FormEvent<HTMLFormElement>): FormSubmitResult {
    event.preventDefault();

    if (!validateComplianceForm(event.currentTarget)) {
        return {
            ok: false,
            message: "Your form submission is not valid. Please check the required fields and try again.",
        };
    }

    return submitComplianceForm(event.currentTarget);
}