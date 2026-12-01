import React, { useEffect, useRef, useState } from "react";
import { ArrowRight, ArrowUpRight, Check, MessageCircle } from "lucide-react";
import { phoneNumber } from "../contact.js";
import serviceCategories from "../serviceCategories.js";

const phonePattern = /^(?:(?:\+|00)?91)?[6-9]\d{9}$/;
const namePattern = /^[\p{L}\p{M}][\p{L}\p{M} .'-]*$/u;
const dimensionsPattern = /^[\p{L}\p{N}][\p{L}\p{N}\s.,×xX/'"-]{0,39}$/u;
const quantityPattern = /^[1-9]\d{0,6}$/;
const detailsPattern = /^(?:[\t\n\r]|[^\u0000-\u001F\u007F]){0,1000}$/;
function validateField(name, value, serviceOptions) {
  const trimmedValue = value.trim();

  switch (name) {
    case "name":
      if (!trimmedValue) return "Please enter your full name.";
      if (trimmedValue.length < 2 || trimmedValue.length > 80 || !namePattern.test(trimmedValue)) {
        return "Use 2–80 letters; spaces, apostrophes, periods, and hyphens are allowed.";
      }
      return "";
    case "phone": {
      const normalizedPhone = trimmedValue.replace(/[\s()-]/g, "");
      return phonePattern.test(normalizedPhone)
        ? ""
        : "Enter a valid 10-digit Indian mobile number, optionally with +91.";
    }
    case "service":
      return serviceOptions.includes(value) ? "" : "Please select a service.";
    case "dimensions":
      return trimmedValue && !dimensionsPattern.test(trimmedValue)
        ? "Use up to 40 letters, numbers, and common dimension characters."
        : "";
    case "quantity":
      return value && !quantityPattern.test(value)
        ? "Enter a whole number between 1 and 1,000,000."
        : "";
    case "installation":
      return value === "Yes" || value === "No"
        ? ""
        : "Please choose whether installation is needed.";
    case "details":
      return detailsPattern.test(value)
        ? ""
        : "Details must be 1,000 characters or fewer.";
    default:
      return "";
  }
}

function FieldError({ name, errors, className = "" }) {
  return errors[name] ? (
    <span id={`${name}-error`} className={`block text-[11px] font-medium text-red-700 ${className}`} role="alert">
      {errors[name]}
    </span>
  ) : null;
}

export default function QuoteSection({ whatsappLink, handleQuote, notice, serviceItems }) {
  const [errors, setErrors] = useState({});
  const [captchaToken, setCaptchaToken] = useState("");
  const [captchaError, setCaptchaError] = useState("");
  const [submitError, setSubmitError] = useState("");
  const [isVerifying, setIsVerifying] = useState(false);
  const [hasSubmitted, setHasSubmitted] = useState(false);
  const captchaContainer = useRef(null);
  const widgetId = useRef(null);
  const formStartedAt = useRef(Date.now());
  const turnstileSiteKey = import.meta.env.VITE_TURNSTILE_SITE_KEY;
  const serviceOptions = [
    ...serviceItems.map(({ name }) => name),
    "Something else",
  ];

  useEffect(() => {
    if (!turnstileSiteKey) return undefined;

    let active = true;
    let script = document.getElementById("cloudflare-turnstile");

    const renderWidget = () => {
      if (!active || !window.turnstile || !captchaContainer.current) return;
      try {
        widgetId.current = window.turnstile.render(captchaContainer.current, {
          sitekey: turnstileSiteKey,
          action: "quote_form",
          callback: (token) => {
            setCaptchaToken(token);
            setCaptchaError("");
            setSubmitError("");
          },
          "expired-callback": () => {
            setCaptchaToken("");
            setCaptchaError("Verification expired. Please complete the check again.");
          },
          "error-callback": () => {
            setCaptchaToken("");
            setCaptchaError("Verification could not load. Please refresh and try again.");
          },
        });
      } catch {
        setCaptchaError("Verification could not load. Please refresh and try again.");
      }
    };

    const handleScriptError = () => {
      if (active) setCaptchaError("Verification could not load. Please refresh and try again.");
    };

    if (window.turnstile) {
      renderWidget();
    } else {
      if (!script) {
        script = document.createElement("script");
        script.id = "cloudflare-turnstile";
        script.src = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";
        script.async = true;
        script.defer = true;
      }
      script.addEventListener("load", renderWidget);
      script.addEventListener("error", handleScriptError);
      if (!script.isConnected) document.head.appendChild(script);
    }

    return () => {
      active = false;
      script?.removeEventListener("load", renderWidget);
      script?.removeEventListener("error", handleScriptError);
      if (widgetId.current !== null && window.turnstile) {
        window.turnstile.remove(widgetId.current);
        widgetId.current = null;
      }
    };
  }, [turnstileSiteKey]);

  const updateFieldError = (name, value) => {
    setErrors((currentErrors) => {
      if (!currentErrors[name]) return currentErrors;
      const message = validateField(name, value, serviceOptions);
      const nextErrors = { ...currentErrors };
      if (message) nextErrors[name] = message;
      else delete nextErrors[name];
      return nextErrors;
    });
  };

  const handleBlur = (event) => {
    const { name, value } = event.target;
    const message = validateField(name, value, serviceOptions);
    setErrors((currentErrors) => {
      const nextErrors = { ...currentErrors };
      if (message) nextErrors[name] = message;
      else delete nextErrors[name];
      return nextErrors;
    });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    if (formData.get("website")) return;

    const fieldNames = ["name", "phone", "service", "dimensions", "quantity", "installation", "details"];
    const nextErrors = {};

    fieldNames.forEach((name) => {
      const message = validateField(
        name,
        String(formData.get(name) || ""),
        serviceOptions,
      );
      if (message) nextErrors[name] = message;
    });

    if (Object.keys(nextErrors).length) {
      setErrors(nextErrors);
      return;
    }

    setErrors({});
    setCaptchaError("");
    setSubmitError("");

    if (!turnstileSiteKey) {
      if (Date.now() - formStartedAt.current < 2500) {
        setCaptchaError("Please take a moment to review the form before sending.");
        return;
      }

      setHasSubmitted(true);
      const submissionWindow = window.open("about:blank", "_blank");
      if (submissionWindow) submissionWindow.opener = null;
      handleQuote(formData, submissionWindow);
      return;
    }

    if (!captchaToken) {
      setCaptchaError("Please complete the human verification check.");
      return;
    }

    setIsVerifying(true);

    const verificationWindow = window.open("about:blank", "_blank");
    if (verificationWindow) verificationWindow.opener = null;

    try {
      const response = await fetch("/api/verify-turnstile", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ token: captchaToken }),
      });
      const result = await response.json().catch(() => null);

      if (!response.ok || !result || result.success !== true) {
        throw new Error(
          result?.error || "Human verification failed. Please try again.",
        );
      }

      setCaptchaToken("");
      if (widgetId.current !== null && window.turnstile) {
        window.turnstile.reset(widgetId.current);
      }
      handleQuote(formData, verificationWindow);
    } catch (error) {
      if (verificationWindow && !verificationWindow.closed) verificationWindow.close();
      setCaptchaToken("");
      if (widgetId.current !== null && window.turnstile) {
        window.turnstile.reset(widgetId.current);
      }
      setSubmitError(
        error instanceof Error
          ? error.message
          : "Human verification failed. Please try again.",
      );
    } finally {
      setIsVerifying(false);
    }
  };

  const handleChange = (event) => {
    updateFieldError(event.target.name, event.target.value);
  };

  return (
    <section className="mx-auto grid w-full grid-cols-[.78fr_1fr] gap-[clamp(45px,8vw,110px)] bg-[#FFF2D7] px-[max(32px,calc((100vw-1160px)/2))] py-[86px] text-[#20263a] max-md:grid-cols-1 max-md:gap-[30px] max-md:px-5 max-md:py-[62px] max-sm:px-[15px]" id="quote">
      <div>
        <p className="inline-flex rounded-full border border-[#FFB40D] bg-[#fff7e5] px-3 py-[7px] text-[9px] font-extrabold uppercase tracking-[1.1px] text-[#9A6500]">LET'S TALK PRINTING
        </p>
        <h2 className="mt-3 font-heading text-[clamp(35px,4vw,48px)] font-bold leading-[1.14] tracking-[-1.6px] max-md:text-[39px]">Looking for Something to Print? <span className="text-[#66423A]">We Can Help!
        </span></h2>
        <p className="mt-[15px] max-w-[360px] text-[13px] leading-[1.75] text-black font-bold">
          Need business cards, brochures, packaging, or something custom-made? Tell us what you have in mind, and we'll help you find the right printing solution at the right price.
        </p>
        <div className="mt-[27px] grid gap-[9px] max-md:grid-cols-2 max-sm:grid-cols-1">
          <a className="flex items-center gap-[11px] rounded-[10px] border border-[#ecdcb8] bg-white p-[11px] text-[#303447] shadow-sm transition hover:border-[#FFB40D] max-md:gap-[9px] max-md:p-[10px]" href={`tel:${phoneNumber}`}><span className="grid h-[35px] w-[35px] shrink-0 place-items-center rounded-[9px] bg-[#fff7e5] text-[#D98B00] max-md:h-[32px] max-md:w-[32px]"><MessageCircle size={18} /></span><span className="grid gap-[4px]"><small className="text-[11px] text-[#687083] max-md:text-[10px]">Prefer to speak with us?
          </small><b className="text-[13px] text-[#303447] max-md:text-[11px]">+91 97390 27757</b></span><ArrowUpRight className="ml-auto text-[#D98B00]" size={16} /></a>
          <a className="flex items-center gap-[11px] rounded-[10px] border border-[#ecdcb8] bg-white p-[11px] text-[#303447] shadow-sm transition hover:border-[#FFB40D] max-md:gap-[9px] max-md:p-[10px]" href={whatsappLink} target="_blank" rel="noreferrer"><span className="grid h-[35px] w-[35px] shrink-0 place-items-center rounded-[9px] bg-[#fff7e5] text-[#D98B00] max-md:h-[32px] max-md:w-[32px]"><MessageCircle size={18} /></span><span className="grid gap-[4px]"><small className="text-[11px] text-[#687083] max-md:text-[10px]">Have questions about your printing needs?
          </small><b className="text-[13px] text-[#303447] max-md:text-[11px]">Chat with our team on WhatsApp.
            </b></span><ArrowUpRight className="ml-auto text-[#D98B00]" size={16} /></a>
        </div>
        <div className="mt-[15px] flex items-center gap-[7px] text-[10px] text-black font-bold"><Check className="text-[#1d956a]" size={16} /> Our team will get back to you during business hours.
        </div>
      </div>

      <form className="rounded-[15px] border border-[#ebe8e2] bg-white p-[25px] shadow-[0_12px_35px_#17202c0b] max-md:px-[15px] max-md:py-[19px]" onSubmit={handleSubmit} noValidate>
        <label className="absolute left-[-10000px] h-px w-px overflow-hidden" aria-hidden="true">
          Website
          <input name="website" type="text" autoComplete="off" tabIndex={-1} />
        </label>
        <div className="mb-5 flex items-baseline justify-between gap-2.5"><h3 className="font-heading text-[19px] font-bold tracking-[-.4px]">Request a quote</h3><p className="text-[9px] text-[#47515c] font-bold">Fields marked * are required.</p></div>
        <div className="grid grid-cols-2 gap-x-3 gap-y-[14px]">
          <label className="grid gap-[7px] text-[14px] font-bold text-[#47515c]">Full name *<input className="h-10 w-full rounded-[7px] border border-[#e2e1dd] bg-white px-[11px] text-[11px] font-normal text-[#25303a] outline-none placeholder:text-[#a2a7ac] focus:border-[#FFB40D] focus:ring-[3px] focus:ring-[#FFB40D]/10" name="name" type="text" autoComplete="name" placeholder="Your name" maxLength={80} onBlur={handleBlur} onChange={handleChange} aria-invalid={Boolean(errors.name)} aria-describedby={errors.name ? "name-error" : undefined} required /><FieldError name="name" errors={errors} /></label>
          <label className="grid gap-[7px] text-[14px] font-bold text-[#47515c]">Phone / WhatsApp *<input className="h-10 w-full rounded-[7px] border border-[#e2e1dd] bg-white px-[11px] text-[11px] font-normal text-[#25303a] outline-none placeholder:text-[#a2a7ac] focus:border-[#FFB40D] focus:ring-[3px] focus:ring-[#FFB40D]/10" name="phone" type="tel" autoComplete="tel" placeholder="+91" maxLength={20} onBlur={handleBlur} onChange={handleChange} aria-invalid={Boolean(errors.phone)} aria-describedby={errors.phone ? "phone-error" : undefined} required /><FieldError name="phone" errors={errors} /></label>
          <label className="col-span-full grid gap-[7px] text-[14px] font-bold text-[#47515c]">What do you need? *
            <select className="h-10 w-full rounded-[7px] border border-[#e2e1dd] bg-white px-[11px] text-[11px] font-normal text-[#25303a] outline-none focus:border-[#FFB40D] focus:ring-[3px] focus:ring-[#FFB40D]/10" name="service" defaultValue="" onBlur={handleBlur} onChange={handleChange} aria-invalid={Boolean(errors.service)} aria-describedby={errors.service ? "service-error" : undefined} required>
              <option value="" disabled>Select a service</option>
              {serviceCategories.map(({ name: category }) => {
                const categoryServices = serviceItems.filter(
                  (service) => service.category === category,
                );

                if (!categoryServices.length) return null;

                return (
                  <optgroup label={category} key={category}>
                    {categoryServices.map(({ name }) => (
                      <option value={name} key={name}>{name}</option>
                    ))}
                  </optgroup>
                );
              })}
              <option value="Others" className="font-bold">Others</option>
            </select>
            <FieldError name="service" errors={errors} />
          </label>
          <label className="grid gap-[7px] text-[14px] font-bold text-[#47515c]">Approx. size<input className="h-10 w-full rounded-[7px] border border-[#e2e1dd] bg-white px-[11px] text-[11px] font-normal text-[#25303a] outline-none placeholder:text-[#a2a7ac] focus:border-[#FFB40D] focus:ring-[3px] focus:ring-[#FFB40D]/10" name="dimensions" type="text" placeholder="e.g. 6 ft × 3 ft" maxLength={40} onBlur={handleBlur} onChange={handleChange} aria-invalid={Boolean(errors.dimensions)} aria-describedby={errors.dimensions ? "dimensions-error" : undefined} /><FieldError name="dimensions" errors={errors} /></label>
          <label className="grid gap-[7px] text-[14px] font-bold text-[#47515c]">Quantity<input className="h-10 w-full rounded-[7px] border border-[#e2e1dd] bg-white px-[11px] text-[11px] font-normal text-[#25303a] outline-none placeholder:text-[#a2a7ac] focus:border-[#FFB40D] focus:ring-[3px] focus:ring-[#FFB40D]/10" name="quantity" type="number" min="1" max="1000000" step="1" placeholder="1" onBlur={handleBlur} onChange={handleChange} aria-invalid={Boolean(errors.quantity)} aria-describedby={errors.quantity ? "quantity-error" : undefined} /><FieldError name="quantity" errors={errors} /></label>
          <fieldset className="col-span-full m-0 flex flex-wrap items-center gap-2.5 border-0 p-0" aria-invalid={Boolean(errors.installation)} aria-describedby={errors.installation ? "installation-error" : undefined}>
            <legend className="mb-2 text-[14px] font-bold text-[#47515c]">Will you need installation?</legend>
            <label className="inline-flex items-center gap-[5px] text-[14px] font-medium text-[#66717e]"><input className="accent-orange" type="radio" name="installation" value="Yes" onBlur={handleBlur} onChange={handleChange} /> Yes</label>
            <label className="inline-flex items-center gap-[5px] text-[14px] font-medium text-[#66717e]"><input className="accent-orange" type="radio" name="installation" value="No" defaultChecked onBlur={handleBlur} onChange={handleChange} /> No</label>
            <FieldError name="installation" errors={errors} className="basis-full" />
          </fieldset>
          <label className="col-span-full grid gap-[7px] text-[14px] font-bold text-[#47515c]">A few more details<textarea className="min-h-[78px] w-full resize-y rounded-[7px] border border-[#e2e1dd] bg-white px-[11px] py-[10px] text-[11px] font-normal text-[#25303a] outline-none placeholder:text-[#a2a7ac] focus:border-[#FFB40D] focus:ring-[3px] focus:ring-[#FFB40D]/10" name="details" rows="3" maxLength={1000} placeholder="Tell us about the project, finish or deadline…" onBlur={handleBlur} onChange={handleChange} aria-invalid={Boolean(errors.details)} aria-describedby={errors.details ? "details-error" : undefined} /><FieldError name="details" errors={errors} /></label>
        </div>
        <div className="mt-4">
          {turnstileSiteKey && <div ref={captchaContainer} aria-label="Human verification" />}
          {captchaError && <p className="mt-2 text-[11px] text-red-700" role="alert">{captchaError}</p>}
          {submitError && <p className="mt-2 text-[11px] text-red-700" role="alert">{submitError}</p>}
        </div>
        <button className="mt-[14px] inline-flex min-h-[43px] w-full items-center justify-center gap-[9px] rounded-lg bg-gradient-to-r from-[#D98B00] to-[#FFD166] px-[17px] text-[13px] font-bold text-white shadow-[0_5px_12px_#FFB40D30] transition hover:-translate-y-px hover:from-[#9A6500] hover:to-[#D98B00] disabled:cursor-not-allowed disabled:opacity-70" type="submit" disabled={isVerifying || hasSubmitted}>
          {isVerifying ? "Verifying..." : hasSubmitted ? "Enquiry opened" : "Continue in WhatsApp"} <ArrowRight size={17} />
        </button>
        {notice && <p className="mt-2.5 text-[11px] leading-[1.5] text-[#12734f]" role="status">{notice}</p>}
      </form>
    </section>
  );
}
