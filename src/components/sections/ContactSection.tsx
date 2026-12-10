"use client";

import {
  type ChangeEvent,
  type FormEvent,
  type ReactNode,
  useEffect,
  useRef,
  useState,
} from "react";
import * as Accordion from "@radix-ui/react-accordion";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  ArrowUpRight,
  AtSign,
  Check,
  Copy,
  Mail,
  MapPin,
  MessageCircle,
  Pencil,
  Plus,
  Send,
} from "lucide-react";

import {
  buildWhatsAppUrl,
  siteConfig,
  type PracticeAreaId,
} from "@/data/site-config";
import { dispatchLayoutChange } from "@/lib/gsap";
import { cn } from "@/lib/utils";

type AreaValue = PracticeAreaId | "otra";

type FormField = "name" | "phone" | "locality" | "message";

interface ConsultationForm {
  name: string;
  phone: string;
  locality: string;
  message: string;
}

type FormErrors = Partial<Record<"name" | "phone", string>>;

const EMPTY_FORM: ConsultationForm = {
  name: "",
  phone: "",
  locality: "",
  message: "",
};

const AREA_OPTIONS: { id: AreaValue; label: string }[] = [
  ...siteConfig.practiceAreas.map((area) => ({
    id: area.id,
    label: area.shortTitle,
  })),
  { id: "otra", label: "Otra consulta" },
];

const ESSENTIAL_FAQ_IDS: string[] = [
  "costo-consulta",
  "cobertura-geografica",
  "modalidad-online",
];

const ESSENTIAL_FAQS = siteConfig.faqs.filter((faq) =>
  ESSENTIAL_FAQ_IDS.includes(faq.id),
);

function areaLabel(area: AreaValue): string {
  return (
    AREA_OPTIONS.find((option) => option.id === area)?.label ?? "Otra consulta"
  );
}

function validate(form: ConsultationForm): FormErrors {
  const errors: FormErrors = {};

  if (form.name.trim().length < 2) {
    errors.name = "Ingresá tu nombre y apellido para saber con quién hablamos.";
  }

  if (form.phone.replace(/\D/g, "").length < 6) {
    errors.phone = "Necesitamos un teléfono o WhatsApp válido para responderte.";
  }

  return errors;
}

function buildConsultationMessage(
  form: ConsultationForm,
  area: AreaValue,
): string {
  const locality = form.locality.trim();
  const message = form.message.trim();

  return [
    "Hola Dr. Mazzeo, quisiera hacer una consulta.",
    "",
    `Nombre: ${form.name.trim()}`,
    `Área: ${areaLabel(area)}`,
    `Teléfono: ${form.phone.trim()}`,
    ...(locality ? [`Localidad: ${locality}`] : []),
    ...(message ? ["", "Consulta:", message] : []),
    "",
    "Enviado desde el sitio web.",
  ].join("\n");
}

function ContactChip({
  icon,
  label,
  value,
  href,
  onCopy,
  copied,
}: {
  icon: ReactNode;
  label: string;
  value: string;
  href: string;
  onCopy?: () => void;
  copied?: boolean;
}) {
  const isExternal = href.startsWith("http");

  return (
    <div className="flex min-w-0 items-center gap-1 rounded-full border border-ivory-200 bg-white/80 p-1 pl-1.5 transition-colors hover:border-gold-500/50">
      <a
        href={href}
        target={isExternal ? "_blank" : undefined}
        rel={isExternal ? "noopener noreferrer" : undefined}
        className="flex min-w-0 flex-1 items-center gap-1.5 rounded-full py-0.5 pr-2 sm:gap-2 sm:py-1 focus-visible:ring-2 focus-visible:ring-gold-500/60 focus-visible:ring-offset-2 focus-visible:ring-offset-ivory-50 focus-visible:outline-none"
      >
        <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-navy-950 text-gold-500 sm:size-8 [&_svg]:size-3.5">
          {icon}
        </span>
        <span className="min-w-0">
          <span className="block text-[11px] font-semibold tracking-[0.14em] text-gold-700 uppercase sm:text-xs">
            {label}
          </span>
          <span className="block truncate text-sm font-medium text-navy-950">
            {value}
          </span>
        </span>
      </a>

      {onCopy ? (
        <button
          type="button"
          onClick={onCopy}
          aria-label={`Copiar ${label}`}
          className="inline-flex size-7 shrink-0 items-center justify-center rounded-full border border-ivory-200 bg-ivory-50 sm:size-8 transition-colors hover:border-gold-500/60 hover:bg-white focus-visible:ring-2 focus-visible:ring-gold-500/60 focus-visible:ring-offset-2 focus-visible:outline-none"
        >
          {copied ? (
            <Check className="size-3.5 text-emerald-600" aria-hidden="true" />
          ) : (
            <Copy className="size-3.5 text-gold-600" aria-hidden="true" />
          )}
          <span className="sr-only" aria-live="polite">
            {copied ? "Copiado" : ""}
          </span>
        </button>
      ) : null}
    </div>
  );
}

const fieldClass =
  "w-full rounded-xl border bg-ivory-50/60 px-4 py-3 text-base text-navy-950 outline-none transition placeholder:text-ink-600/50 focus:bg-white focus:ring-2";
const fieldOkClass =
  "border-ivory-200 focus:border-gold-500 focus:ring-gold-500/20";
const fieldErrorClass =
  "border-red-300 focus:border-red-400 focus:ring-red-200/50";
const labelClass =
  "block text-xs font-semibold tracking-[0.12em] text-ink-600 uppercase sm:text-[0.8125rem]";
const errorClass = "mt-1.5 text-xs leading-relaxed text-red-600";
const secondaryButtonClass =
  "inline-flex items-center justify-center gap-2 rounded-xl border border-ivory-200 bg-white px-4 py-2.5 text-sm font-semibold text-navy-950 transition-colors hover:border-gold-500/60 hover:bg-ivory-50 focus-visible:ring-2 focus-visible:ring-gold-500/60 focus-visible:ring-offset-2 focus-visible:outline-none";

export function ContactSection({
  selectedArea,
  onAreaChange,
}: {
  selectedArea: PracticeAreaId | "otra";
  onAreaChange?: (area: PracticeAreaId | "otra") => void;
}) {
  const [form, setForm] = useState<ConsultationForm>(EMPTY_FORM);
  const [errors, setErrors] = useState<FormErrors>({});
  const [showOptional, setShowOptional] = useState(false);
  const [uncontrolledArea, setUncontrolledArea] =
    useState<AreaValue>(selectedArea);
  const prefersReducedMotion = useReducedMotion();
  const [readyMessage, setReadyMessage] = useState<string | null>(null);
  const [copyState, setCopyState] = useState<"idle" | "copied" | "error">(
    "idle",
  );
  const [copiedContact, setCopiedContact] = useState<
    "whatsapp" | "email" | null
  >(null);
  const contactCopyTimeout = useRef<number | null>(null);
  const hasMountedRef = useRef(false);

  useEffect(() => {
    return () => {
      if (contactCopyTimeout.current !== null) {
        window.clearTimeout(contactCopyTimeout.current);
      }
    };
  }, []);

  useEffect(() => {
    if (!hasMountedRef.current) {
      hasMountedRef.current = true;
      return;
    }

    const timeoutId = window.setTimeout(dispatchLayoutChange, 320);
    return () => window.clearTimeout(timeoutId);
  }, [readyMessage]);

  const activeArea = onAreaChange ? selectedArea : uncontrolledArea;

  async function handleCopyContact(key: "whatsapp" | "email", value: string) {
    try {
      await navigator.clipboard.writeText(value);
    } catch {
      return;
    }

    setCopiedContact(key);

    if (contactCopyTimeout.current !== null) {
      window.clearTimeout(contactCopyTimeout.current);
    }

    contactCopyTimeout.current = window.setTimeout(() => {
      setCopiedContact(null);
    }, 2000);
  }

  function handleAreaSelect(area: AreaValue) {
    setUncontrolledArea(area);
    onAreaChange?.(area);
  }

  function handleToggleOptional() {
    setShowOptional((prev) => !prev);
    window.setTimeout(dispatchLayoutChange, 360);
  }

  function updateField(field: FormField, value: string) {
    setForm((prev) => {
      if (field === "name") return { ...prev, name: value };
      if (field === "phone") return { ...prev, phone: value };
      if (field === "locality") return { ...prev, locality: value };
      return { ...prev, message: value };
    });

    if (field === "name" || field === "phone") {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  }

  function handleFieldChange(
    field: FormField,
    event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) {
    updateField(field, event.target.value);
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const nextErrors = validate(form);
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      return;
    }

    setCopyState("idle");
    setReadyMessage(buildConsultationMessage(form, activeArea));
  }

  async function handleCopy() {
    if (!readyMessage) return;

    try {
      await navigator.clipboard.writeText(readyMessage);
      setCopyState("copied");
    } catch {
      setCopyState("error");
    }
  }

  function handleEdit() {
    setReadyMessage(null);
    setCopyState("idle");
  }

  const whatsappHref = readyMessage
    ? buildWhatsAppUrl(readyMessage)
    : buildWhatsAppUrl(siteConfig.hero.primaryWhatsappPrefill);
  const trimmedMessage = form.message.trim();
  const trimmedLocality = form.locality.trim();

  return (
    <section id="contacto" className="scroll-mt-16 bg-ivory-50 py-6 sm:scroll-mt-[72px] sm:py-12 lg:py-16">
      <div className="mx-auto grid w-full max-w-7xl grid-cols-1 gap-4 px-5 sm:gap-8 sm:px-8 lg:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)] lg:items-start lg:gap-12 lg:px-10">
        <div
          data-gsap="reveal-up"
          className="min-w-0 lg:col-start-1 lg:row-start-1 lg:order-1"
        >
          <p className="flex items-center gap-3 text-xs font-semibold tracking-[0.22em] text-gold-700 uppercase">
            <span
              aria-hidden="true"
              data-gsap="gold-line"
              className="h-px w-8 bg-gold-500"
            />
            Contacto directo
          </p>

          <h2 className="mt-2 max-w-xl font-serif text-3xl leading-[1.1] font-semibold tracking-[-0.01em] text-navy-900 text-balance sm:text-4xl lg:text-[2.75rem]">
            Contanos tu consulta
          </h2>

          <p className="mt-2 max-w-lg text-base leading-relaxed text-ink-600">
            Elegí WhatsApp o completá el formulario. La primera evaluación no
            tiene costo y la respondemos a la brevedad.
          </p>
        </div>

        <div
          data-gsap="reveal-up"
          className="min-w-0 rounded-2xl border border-ivory-200 bg-white p-3.5 shadow-sm sm:p-7 lg:order-2 lg:col-start-2 lg:row-span-2 lg:row-start-1"
        >
          <AnimatePresence mode="wait" initial={false}>
            {readyMessage ? (
              <motion.div
                key="confirmation"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              >
                <span className="inline-flex size-11 items-center justify-center rounded-full bg-emerald-500/10 text-emerald-600">
                  <Check className="size-5" aria-hidden="true" />
                </span>

                <p className="mt-4 text-xs font-semibold tracking-[0.24em] text-gold-700 uppercase">
                  Consulta lista
                </p>
                <h3 className="mt-1 font-serif text-2xl leading-snug font-semibold text-navy-900">
                  Revisá y enviá por WhatsApp
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-600">
                  Armamos el mensaje con tus datos. Al abrirlo en WhatsApp podés
                  enviarlo desde tu teléfono, sin cargar nada de nuevo.
                </p>

                <div className="mt-5 rounded-xl border border-ivory-200 bg-ivory-50/70 p-4">
                  <p className="text-sm font-semibold text-navy-950">
                    {form.name.trim()}
                  </p>
                  <p className="mt-0.5 text-xs font-semibold tracking-[0.14em] text-gold-700 uppercase">
                    {areaLabel(activeArea)}
                  </p>
                  <p className="mt-2 text-xs text-ink-600">
                    {form.phone.trim()}
                    {trimmedLocality ? ` · ${trimmedLocality}` : null}
                  </p>
                  {trimmedMessage ? (
                    <p className="mt-3 line-clamp-4 text-sm leading-relaxed whitespace-pre-line text-ink-600">
                      {trimmedMessage}
                    </p>
                  ) : null}
                </div>

                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gold-500 px-5 py-3.5 text-base font-semibold text-navy-950 shadow-sm transition-colors hover:bg-gold-200 focus-visible:ring-2 focus-visible:ring-gold-600/70 focus-visible:ring-offset-2 focus-visible:outline-none"
                >
                  <MessageCircle className="size-4" aria-hidden="true" />
                  Abrir en WhatsApp con mi consulta
                  <ArrowUpRight className="size-4" aria-hidden="true" />
                </a>

                <div className="mt-2.5 grid gap-2 sm:grid-cols-2">
                  <button
                    type="button"
                    onClick={handleCopy}
                    className={secondaryButtonClass}
                  >
                    {copyState === "copied" ? (
                      <Check
                        className="size-4 text-emerald-600"
                        aria-hidden="true"
                      />
                    ) : (
                      <Copy
                        className="size-4 text-gold-600"
                        aria-hidden="true"
                      />
                    )}
                    {copyState === "copied"
                      ? "Resumen copiado"
                      : "Copiar resumen"}
                  </button>

                  <button
                    type="button"
                    onClick={handleEdit}
                    className={secondaryButtonClass}
                  >
                    <Pencil
                      className="size-4 text-gold-600"
                      aria-hidden="true"
                    />
                    Editar consulta
                  </button>
                </div>

                <p
                  aria-live="polite"
                  className={cn(
                    "mt-3 text-xs leading-relaxed",
                    copyState === "error" ? "text-red-600" : "text-ink-600",
                  )}
                >
                  {copyState === "copied"
                    ? "Copiamos el resumen al portapapeles. También podés abrirlo directo en WhatsApp."
                    : copyState === "error"
                      ? "No pudimos copiar automáticamente. Mantené presionado el resumen para copiarlo a mano."
                      : "Tu consulta no se guarda en ningún servidor: viaja con vos al abrir WhatsApp."}
                </p>
              </motion.div>
            ) : (
              <motion.div
                key="form"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-xs font-semibold tracking-[0.24em] text-gold-700 uppercase">
                      Consulta guiada
                    </p>
                    <h3 className="mt-1 font-serif text-2xl leading-snug font-semibold text-navy-900 sm:text-[1.7rem]">
                      Prepará tu mensaje
                    </h3>
                  </div>
                  <span className="hidden shrink-0 rounded-full border border-gold-500/35 bg-gold-200/35 px-3 py-1 text-xs font-semibold text-gold-700 sm:inline">
                    Sin costo
                  </span>
                </div>
                <p className="mt-1.5 text-sm leading-relaxed text-ink-600 sm:text-base">
                  Completá los datos y abrí WhatsApp con el mensaje listo para
                  enviar.
                </p>

                <form onSubmit={handleSubmit} noValidate className="mt-4 sm:mt-5">
                  <fieldset>
                    <legend className={labelClass}>
                      Área de la consulta
                    </legend>
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {AREA_OPTIONS.map((option) => {
                        const isActive = activeArea === option.id;

                        return (
                          <button
                            key={option.id}
                            type="button"
                            aria-pressed={isActive}
                            onClick={() => handleAreaSelect(option.id)}
                            className={cn(
                              "rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors focus-visible:ring-2 focus-visible:ring-gold-500/60 focus-visible:ring-offset-2 focus-visible:outline-none sm:text-sm",
                              isActive
                                ? "border-navy-950 bg-navy-950 text-ivory-50 shadow-sm"
                                : "border-ivory-200 bg-ivory-50 text-ink-600 hover:border-gold-500/60 hover:text-navy-950",
                            )}
                          >
                            {option.label}
                          </button>
                        );
                      })}
                    </div>
                  </fieldset>

                  <div className="mt-3 grid gap-3 sm:mt-4 sm:grid-cols-2 sm:gap-4">
                    <div>
                      <label htmlFor="contact-name" className={labelClass}>
                        Nombre y apellido
                      </label>
                      <input
                        id="contact-name"
                        name="name"
                        type="text"
                        autoComplete="name"
                        value={form.name}
                        onChange={(event) =>
                          handleFieldChange("name", event)
                        }
                        placeholder="Ej. Ana Pérez"
                        aria-required="true"
                        aria-invalid={Boolean(errors.name)}
                        aria-describedby={
                          errors.name ? "contact-name-error" : undefined
                        }
                        className={cn(
                          fieldClass,
                          "mt-2",
                          errors.name ? fieldErrorClass : fieldOkClass,
                        )}
                      />
                      {errors.name ? (
                        <p id="contact-name-error" className={errorClass}>
                          {errors.name}
                        </p>
                      ) : null}
                    </div>

                    <div>
                      <label htmlFor="contact-phone" className={labelClass}>
                        Teléfono o WhatsApp
                      </label>
                      <input
                        id="contact-phone"
                        name="phone"
                        type="tel"
                        inputMode="tel"
                        autoComplete="tel"
                        value={form.phone}
                        onChange={(event) =>
                          handleFieldChange("phone", event)
                        }
                        placeholder="Ej. 11 5555 5555"
                        aria-required="true"
                        aria-invalid={Boolean(errors.phone)}
                        aria-describedby={
                          errors.phone ? "contact-phone-error" : undefined
                        }
                        className={cn(
                          fieldClass,
                          "mt-2",
                          errors.phone ? fieldErrorClass : fieldOkClass,
                        )}
                      />
                      {errors.phone ? (
                        <p id="contact-phone-error" className={errorClass}>
                          {errors.phone}
                        </p>
                      ) : null}
                    </div>
                  </div>

                  <button
                    type="button"
                    aria-expanded={showOptional}
                    aria-controls="contact-optional"
                    onClick={handleToggleOptional}
                    className="mt-3 inline-flex items-center gap-2 rounded-full px-1 text-sm font-semibold text-gold-700 transition-colors hover:text-navy-950 focus-visible:ring-2 focus-visible:ring-gold-500/60 focus-visible:ring-offset-2 focus-visible:outline-none sm:mt-4"
                  >
                    <Plus
                      className={cn(
                        "size-4 transition-transform duration-300 ease-out",
                        showOptional ? "rotate-45" : null,
                      )}
                      strokeWidth={2.2}
                      aria-hidden="true"
                    />
                    {showOptional
                      ? "Ocultar detalle opcional"
                      : "Agregar detalle o localidad (opcional)"}
                  </button>

                  <AnimatePresence initial={false}>
                    {showOptional ? (
                      <motion.div
                        id="contact-optional"
                        key="contact-optional"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{
                          duration: prefersReducedMotion ? 0 : 0.34,
                          ease: [0.22, 1, 0.36, 1],
                        }}
                        className="overflow-hidden"
                      >
                        <div className="mt-4 grid gap-4 border-t border-ivory-200 pt-4">
                          <div>
                            <label
                              htmlFor="contact-locality"
                              className={labelClass}
                            >
                              Localidad{" "}
                              <span className="font-normal tracking-normal text-ink-600/70 normal-case">
                                (CABA / Zona GBA / Provincia)
                              </span>
                            </label>
                            <input
                              id="contact-locality"
                              name="locality"
                              type="text"
                              autoComplete="address-level2"
                              value={form.locality}
                              onChange={(event) =>
                                handleFieldChange("locality", event)
                              }
                              placeholder="Ej. Caballito, CABA"
                              className={cn(fieldClass, "mt-2", fieldOkClass)}
                            />
                          </div>

                          <div>
                            <label
                              htmlFor="contact-message"
                              className={labelClass}
                            >
                              Contanos brevemente qué ocurrió
                            </label>
                            <textarea
                              id="contact-message"
                              name="message"
                              rows={3}
                              value={form.message}
                              onChange={(event) =>
                                handleFieldChange("message", event)
                              }
                              placeholder="Fechas, lugar y qué necesitás resolver."
                              className={cn(
                                fieldClass,
                                "mt-2 resize-none",
                                fieldOkClass,
                              )}
                            />
                          </div>
                        </div>
                      </motion.div>
                    ) : null}
                  </AnimatePresence>

                  <button
                    type="submit"
                    className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-navy-950 px-5 py-3.5 text-base font-semibold text-ivory-50 shadow-sm transition-colors hover:bg-navy-800 focus-visible:ring-2 focus-visible:ring-gold-500/70 focus-visible:ring-offset-2 focus-visible:outline-none sm:mt-5"
                  >
                    <Send
                      className="size-4 text-gold-500"
                      aria-hidden="true"
                    />
                    Preparar mi consulta
                  </button>

                  <p className="mt-2 text-center text-xs leading-relaxed text-ink-600 sm:mt-3 sm:text-[0.8125rem]">
                    No se envía nada hasta que confirmes en WhatsApp.
                  </p>
                </form>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <div className="min-w-0 lg:col-start-1 lg:row-start-2 lg:order-1">
          <div data-gsap="stagger-group" className="grid gap-1.5 sm:gap-2">
            <ContactChip
              icon={<MessageCircle aria-hidden="true" />}
              label="WhatsApp"
              value={siteConfig.brand.whatsappDisplay}
              href={buildWhatsAppUrl(siteConfig.hero.primaryWhatsappPrefill)}
              copied={copiedContact === "whatsapp"}
              onCopy={() =>
                handleCopyContact("whatsapp", siteConfig.brand.whatsappDisplay)
              }
            />
            <ContactChip
              icon={<AtSign aria-hidden="true" />}
              label="Instagram"
              value={siteConfig.brand.instagramHandle}
              href={siteConfig.brand.instagramUrl}
            />
            <ContactChip
              icon={<Mail aria-hidden="true" />}
              label="Email"
              value={siteConfig.brand.email}
              href={`mailto:${siteConfig.brand.email}`}
              copied={copiedContact === "email"}
              onCopy={() => handleCopyContact("email", siteConfig.brand.email)}
            />
          </div>

          <p className="mt-2 flex items-start gap-2 text-xs leading-relaxed text-ink-600 sm:mt-3 sm:text-sm">
            <MapPin
              className="mt-0.5 size-3.5 shrink-0 text-gold-600"
              aria-hidden="true"
            />
            <span>
              {siteConfig.brand.jurisdiction} · {siteConfig.brand.hours}
            </span>
          </p>

          <div id="preguntas" className="mt-4 scroll-mt-20 sm:mt-6">
            <p className="text-xs font-semibold tracking-[0.2em] text-gold-700 uppercase">
              Preguntas esenciales
            </p>
            <Accordion.Root
              type="single"
              collapsible
              onValueChange={() =>
                window.setTimeout(dispatchLayoutChange, 300)
              }
              className="mt-2 border-t border-ivory-200"
            >
              {ESSENTIAL_FAQS.map((faq) => (
                <Accordion.Item
                  key={faq.id}
                  value={faq.id}
                  className="border-b border-ivory-200"
                >
                  <Accordion.Header>
                    <Accordion.Trigger className="group flex w-full items-center justify-between gap-4 py-2.5 text-left sm:py-3.5 transition-colors hover:text-gold-600 focus-visible:ring-2 focus-visible:ring-gold-500/60 focus-visible:ring-offset-2 focus-visible:outline-none">
                      <span className="font-serif text-base leading-snug font-semibold text-navy-900 sm:text-lg">
                        {faq.question}
                      </span>
                      <span
                        aria-hidden="true"
                        className="flex size-6 shrink-0 items-center justify-center rounded-full border border-ivory-200 text-navy-950 transition-colors group-data-[state=open]:border-navy-950 group-data-[state=open]:bg-navy-950 group-data-[state=open]:text-gold-500"
                      >
                        <Plus className="size-3.5 transition-transform duration-300 ease-out group-data-[state=open]:rotate-45" />
                      </span>
                    </Accordion.Trigger>
                  </Accordion.Header>
                  <Accordion.Content className="overflow-hidden data-[state=closed]:animate-[faq-accordion-up_220ms_ease-out] data-[state=open]:animate-[faq-accordion-down_280ms_ease-out] motion-reduce:animate-none">
                    <div className="pb-4 pr-2 text-sm leading-relaxed text-ink-600 sm:text-[0.95rem]">
                      {faq.answer}
                    </div>
                  </Accordion.Content>
                </Accordion.Item>
              ))}
            </Accordion.Root>
          </div>
        </div>
      </div>
    </section>
  );
}
