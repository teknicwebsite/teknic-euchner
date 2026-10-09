"use client";

import { useRef, useState } from "react";

const FIELDS = ["name", "email", "phone", "message"];

const INITIAL = { name: "", email: "", phone: "", message: "", website: "" };

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

// Digits only. Handles pasted "+91 98765 43210" and "098765 43210".
function sanitizePhone(raw) {
    let digits = raw.replace(/\D/g, "");
    if (digits.length === 12 && digits.startsWith("91")) digits = digits.slice(2);
    else if (digits.length === 11 && digits.startsWith("0")) digits = digits.slice(1);
    return digits.slice(0, 10);
}

function validate(field, value) {
    const v = typeof value === "string" ? value.trim() : "";

    switch (field) {
        case "name":
            if (!v) return "Please enter your name.";
            if (v.length < 2) return "Name must be at least 2 characters.";
            return "";
        case "email":
            if (!v) return "Please enter your email address.";
            if (!EMAIL_RE.test(v)) return "Please enter a valid email address.";
            return "";
        case "phone":
            if (!v) return "Please enter your phone number.";
            if (v.length !== 10) return "Enter a valid 10-digit phone number.";
            return "";
        case "message":
            if (!v) return "Please enter your message.";
            if (v.length < 10) return "Message must be at least 10 characters.";
            return "";
        default:
            return "";
    }
}

function FieldError({ id, message }) {
    if (!message) return null;
    return (
        <p id={id} className="contact-s4-error" role="alert">
            {message}
        </p>
    );
}

export default function ContactEnquiry() {
    const [values, setValues] = useState(INITIAL);
    const [errors, setErrors] = useState({});
    const [status, setStatus] = useState("idle"); // idle | sending | success | error
    const fieldRefs = useRef({});
    const sendingRef = useRef(false);

    function focusField(field) {
        fieldRefs.current[field]?.focus();
    }

    function handleChange(event) {
        const { name, value } = event.target;
        const next = name === "phone" ? sanitizePhone(value) : value;

        setValues((prev) => ({ ...prev, [name]: next }));

        // Clear the error as soon as the user fixes the field
        if (errors[name]) {
            setErrors((prev) => ({ ...prev, [name]: validate(name, next) }));
        }

        if (status === "success" || status === "error") setStatus("idle");
    }

    function handleBlur(event) {
        const { name } = event.target;
        if (!FIELDS.includes(name)) return;
        setErrors((prev) => ({ ...prev, [name]: validate(name, values[name]) }));
    }

    async function handleSubmit(event) {
        event.preventDefault();
        if (sendingRef.current) return;

        const nextErrors = {};
        FIELDS.forEach((field) => {
            const message = validate(field, values[field]);
            if (message) nextErrors[field] = message;
        });

        setErrors(nextErrors);

        const firstInvalid = FIELDS.find((field) => nextErrors[field]);
        if (firstInvalid) {
            setStatus("idle");
            focusField(firstInvalid);
            return;
        }

        sendingRef.current = true;
        setStatus("sending");

        try {
            const response = await fetch("/api/contact", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    name: values.name.trim(),
                    email: values.email.trim(),
                    phone: values.phone,
                    message: values.message.trim(),
                    website: values.website, // honeypot
                }),
            });

            if (response.ok) {
                setValues(INITIAL);
                setErrors({});
                setStatus("success");
                return;
            }

            if (response.status === 400) {
                const data = await response.json().catch(() => null);
                if (data && data.errors) {
                    setErrors(data.errors);
                    setStatus("idle");
                    const first = FIELDS.find((field) => data.errors[field]);
                    if (first) focusField(first);
                    return;
                }
            }

            setStatus("error"); // values stay, so the user can retry
        } catch {
            setStatus("error");
        } finally {
            sendingRef.current = false;
        }
    }

    const sending = status === "sending";

    return (
        <section
            className="contact-s4-section"
            aria-labelledby="contact-s4-title"
        >
            <img
                className="contact-s4-curve"
                src="/assets/contact/contact-s4-curve.svg"
                alt=""
                width="300"
                height="100"
                aria-hidden="true"
            />

            <div className="contact-s4-inner">
                {/* ---------- Left column ---------- */}
                <div className="contact-s4-left">
                    <div className="contact-s4-head">
                        <div className="about-s1-tag">
                            <span className="about-s1-corner about-s1-corner--tl" />
                            <span className="about-s1-corner about-s1-corner--tr" />
                            <span className="about-s1-corner about-s1-corner--bl" />
                            <span className="about-s1-corner about-s1-corner--br" />
                            <span className="about-s1-tag-text">SEND US YOUR REQUIREMENT</span>
                        </div>

                        <h2 id="contact-s4-title" className="contact-s4-heading">
                            Tell Us What You Need.
                        </h2>
                    </div>

                    <div className="contact-s4-body">
                        <div className="red-line" aria-hidden="true" />
                        <div className="contact-s4-lead">
                            <p className="contact-s4-subheading">
                                Have a product enquiry or an application you’d like to discuss?
                            </p>
                            <p className="contact-s4-note">
                                Fill in the form and our team will get in touch.
                            </p>
                        </div>
                    </div>
                </div>

                {/* ---------- Form card ---------- */}
                <form
                    className="contact-s4-card"
                    onSubmit={handleSubmit}
                    onFocus={() => {
                        if (status === "success" || status === "error") setStatus("idle");
                    }}
                    noValidate
                    aria-label="Enquiry form"
                >
                    <span className="contact-s4-corner contact-s4-corner--tl" aria-hidden="true" />
                    <span className="contact-s4-corner contact-s4-corner--tl" aria-hidden="true" />
                    <span className="contact-s4-corner contact-s4-corner--tr" aria-hidden="true" />
                    <span className="contact-s4-corner contact-s4-corner--bl" aria-hidden="true" />
                    <span className="contact-s4-corner contact-s4-corner--br" aria-hidden="true" />

                    <div className="contact-s4-fields">
                        {/* NAME */}
                        <div className="contact-s4-field">
                            <label className="contact-s4-label" htmlFor="contact-s4-name">
                                Name
                            </label>
                            <input
                                id="contact-s4-name"
                                ref={(el) => { fieldRefs.current.name = el; }}
                                className="contact-s4-control"
                                type="text"
                                name="name"
                                value={values.name}
                                onChange={handleChange}
                                onBlur={handleBlur}
                                placeholder="eg, Jack Smith"
                                autoComplete="name"
                                maxLength={80}
                                required
                                aria-invalid={errors.name ? "true" : "false"}
                                aria-describedby={errors.name ? "contact-s4-name-error" : undefined}
                            />
                            <FieldError id="contact-s4-name-error" message={errors.name} />
                        </div>

                        {/* EMAIL + PHONE */}
                        <div className="contact-s4-row">
                            <div className="contact-s4-field">
                                <label className="contact-s4-label" htmlFor="contact-s4-email">
                                    Email
                                </label>
                                <input
                                    id="contact-s4-email"
                                    ref={(el) => { fieldRefs.current.email = el; }}
                                    className="contact-s4-control"
                                    type="email"
                                    name="email"
                                    value={values.email}
                                    onChange={handleChange}
                                    onBlur={handleBlur}
                                    placeholder="eg, jacksmith@gmail.com"
                                    autoComplete="email"
                                    maxLength={254}
                                    required
                                    aria-invalid={errors.email ? "true" : "false"}
                                    aria-describedby={errors.email ? "contact-s4-email-error" : undefined}
                                />
                                <FieldError id="contact-s4-email-error" message={errors.email} />
                            </div>

                            <div className="contact-s4-field">
                                <label className="contact-s4-label" htmlFor="contact-s4-phone">
                                    Phone number
                                </label>
                                <div className={`contact-s4-phone${errors.phone ? " is-invalid" : ""}`}>
                                    <span className="contact-s4-phone-code" aria-hidden="true">91</span>
                                    <span className="contact-s4-phone-divider" aria-hidden="true" />
                                    <input
                                        id="contact-s4-phone"
                                        ref={(el) => { fieldRefs.current.phone = el; }}
                                        type="tel"
                                        inputMode="numeric"
                                        name="phone"
                                        value={values.phone}
                                        onChange={handleChange}
                                        onBlur={handleBlur}
                                        placeholder="9876543210"
                                        autoComplete="tel-national"
                                        required
                                        aria-invalid={errors.phone ? "true" : "false"}
                                        aria-describedby={errors.phone ? "contact-s4-phone-error" : undefined}
                                    />
                                </div>
                                <FieldError id="contact-s4-phone-error" message={errors.phone} />
                            </div>
                        </div>

                        {/* MESSAGE */}
                        <div className="contact-s4-field">
                            <label className="contact-s4-label" htmlFor="contact-s4-message">
                                Message
                            </label>
                            <textarea
                                id="contact-s4-message"
                                ref={(el) => { fieldRefs.current.message = el; }}
                                className="contact-s4-control"
                                name="message"
                                value={values.message}
                                onChange={handleChange}
                                onBlur={handleBlur}
                                placeholder="Enter your message here..."
                                maxLength={1000}
                                required
                                aria-invalid={errors.message ? "true" : "false"}
                                aria-describedby={errors.message ? "contact-s4-message-error" : undefined}
                            />
                            <FieldError id="contact-s4-message-error" message={errors.message} />
                        </div>
                    </div>

                    {/* Honeypot: hidden from people, bots fill it */}
                    <div className="contact-s4-hp" aria-hidden="true">
                        <label>
                            Website
                            <input
                                type="text"
                                name="website"
                                value={values.website}
                                onChange={handleChange}
                                tabIndex={-1}
                                autoComplete="off"
                            />
                        </label>
                    </div>

                    <div className="contact-s4-actions">
                        <button
                            type="submit"
                            className="contact-s4-button"
                            disabled={sending}
                            aria-busy={sending}
                        >
                            {sending ? "Sending..." : "Send Enquiry"}
                        </button>

                        {status === "success" && (
                            <p className="contact-s4-status contact-s4-status--success" role="status">
                                Thank you. Your enquiry has been sent. Our team will get back to you shortly.
                            </p>
                        )}

                        {status === "error" && (
                            <p className="contact-s4-status contact-s4-status--error" role="alert">
                                Something went wrong. Please try again, or email us at marketing@teknic-euchner.co.in.
                            </p>
                        )}
                    </div>
                </form>
            </div>
        </section >
    );
}