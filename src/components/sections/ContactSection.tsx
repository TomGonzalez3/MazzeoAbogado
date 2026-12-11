"use client";

import {
  type ChangeEvent,
  type FormEvent,
  useEffect,
  useRef,
  useState,
} from "react";
import {
  ArrowUpRight,
  Check,
  Copy,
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

function areaLabel(area: AreaValue): string {
  return (
    AREA_OPTIONS.find((option) => option.id === area)?.label ?? "Otra consulta"
  );
}

function validate(form: ConsultationForm): FormErrors {
  const errors: FormErrors = {};

  if (form.name.trim().length < 2) {
    errors.name = "Ingresá tu nombre y apellido para saber con quién hablo.";
  }

  if (form.phone.replace(/\D/g, "").length < 6) {
    errors.phone = "Necesito un teléfono o WhatsApp válido para responderte.";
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

const fieldClass =
  "w-full rounded-[4px] border bg-[#F5F7FA] px-4 py-3 text-base text-navy-950 outline-none transition-colors duration-150 placeholder:text-[#4A5568]/50 focus:border-navy-900 focus:bg-white focus:ring-2";
const fieldOkClass =
  "border-[#C3CEDB] focus:border-navy-900 focus:ring-navy-900/15";
const fieldErrorClass =
  "border-red-300 focus:border-red-400 focus:ring-red-200/50";
const labelClass =
  "block text-xs font-medium tracking-[0.14em] text-[#4A5568] uppercase lg:text-[11px] lg:tracking-[0.18em]";
const errorClass =
  "mt-1.5 text-[13px] leading-relaxed text-red-600 lg:text-xs";
const secondaryButtonClass =
  "inline-flex min-h-11 touch-manipulation items-center justify-center gap-2 rounded-[4px] border border-[#C3CEDB] bg-white px-4 py-2.5 text-sm font-medium text-navy-950 transition-colors hover:border-navy-900/35 hover:bg-[#F5F7FA] focus-visible:ring-2 focus-visible:ring-navy-900/15 focus-visible:ring-offset-2 focus-visible:outline-none lg:min-h-0";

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
    window.setTimeout(dispatchLayoutChange, 220);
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
    <section
      id="contacto"
      aria-labelledby="contact-heading"
      className="scroll-mt-20 bg-[#F5F7FA] py-10 lg:py-28"
    >
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12 lg:gap-14">
          <div data-gsap="reveal-up" className="min-w-0 lg:col-span-5">
            <p className="text-[11px] font-semibold tracking-[0.16em] text-[#8A6A3C] uppercase">
              Contacto directo
            </p>

            <div className="mt-3 overflow-hidden pb-[0.08em] sm:mt-4">
              <h2
                id="contact-heading"
                data-gsap="mask-reveal"
                className="font-display-boca text-[2.2rem] leading-[1.05] tracking-[-0.02em] text-navy-900 text-balance sm:text-5xl lg:text-[3.2rem]"
              >
                Contame <span className="text-[#8A6A3C]">tu caso</span>
              </h2>
            </div>

            <p className="mt-4 max-w-md text-[15px] leading-relaxed text-[#4A5568] sm:mt-5 sm:text-base">
              Escribime por WhatsApp o prepará tu mensaje acá. También podés
              copiar mi teléfono o correo para escribirme cuando quieras.
            </p>

            <div className="mt-6 border-t border-navy-900/10 lg:mt-9">
              <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 border-b border-navy-900/10 py-3 lg:py-4">
                <a
                  href={buildWhatsAppUrl(
                    siteConfig.hero.primaryWhatsappPrefill,
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex min-h-11 min-w-0 flex-col justify-center focus-visible:ring-2 focus-visible:ring-gold-500/60 focus-visible:outline-none"
                >
                  <span className="block text-xs font-medium tracking-[0.14em] text-gold-700 uppercase lg:text-[11px] lg:tracking-[0.18em]">
                    WhatsApp directo
                  </span>
                  <span className="mt-1 block truncate text-[15px] font-medium text-navy-900 transition-colors duration-[400ms] ease-[cubic-bezier(0.66,0.01,0.18,1)] group-hover:text-gold-700 lg:text-sm">
                    {siteConfig.brand.whatsappDisplay}
                  </span>
                </a>
                <button
                  type="button"
                  onClick={() =>
                    handleCopyContact(
                      "whatsapp",
                      siteConfig.brand.whatsappDisplay,
                    )
                  }
                  aria-label="Copiar el número de WhatsApp"
                  className="-my-1.5 inline-flex size-11 touch-manipulation items-center justify-center rounded-[4px] text-gold-600/80 transition-colors hover:bg-navy-900/5 hover:text-gold-700 focus-visible:ring-2 focus-visible:ring-gold-500/60 focus-visible:outline-none lg:my-0 lg:size-8"
                >
                  {copiedContact === "whatsapp" ? (
                    <Check className="size-4 text-emerald-600" aria-hidden="true" />
                  ) : (
                    <Copy className="size-4" aria-hidden="true" />
                  )}
                  <span className="sr-only" aria-live="polite">
                    {copiedContact === "whatsapp" ? "Copiado" : ""}
                  </span>
                </button>
              </div>

              <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 border-b border-navy-900/10 py-3 lg:py-4">
                <a
                  href={`mailto:${siteConfig.brand.email}`}
                  className="group flex min-h-11 min-w-0 flex-col justify-center focus-visible:ring-2 focus-visible:ring-gold-500/60 focus-visible:outline-none"
                >
                  <span className="block text-xs font-medium tracking-[0.14em] text-gold-700 uppercase lg:text-[11px] lg:tracking-[0.18em]">
                    Correo electrónico
                  </span>
                  <span className="mt-1 block truncate text-[15px] font-medium text-navy-900 transition-colors duration-[400ms] ease-[cubic-bezier(0.66,0.01,0.18,1)] group-hover:text-gold-700 lg:text-sm">
                    {siteConfig.brand.email}
                  </span>
                </a>
                <button
                  type="button"
                  onClick={() =>
                    handleCopyContact("email", siteConfig.brand.email)
                  }
                  aria-label="Copiar el correo electrónico"
                  className="-my-1.5 inline-flex size-11 touch-manipulation items-center justify-center rounded-[4px] text-gold-600/80 transition-colors hover:bg-navy-900/5 hover:text-gold-700 focus-visible:ring-2 focus-visible:ring-gold-500/60 focus-visible:outline-none lg:my-0 lg:size-8"
                >
                  {copiedContact === "email" ? (
                    <Check className="size-4 text-emerald-600" aria-hidden="true" />
                  ) : (
                    <Copy className="size-4" aria-hidden="true" />
                  )}
                  <span className="sr-only" aria-live="polite">
                    {copiedContact === "email" ? "Copiado" : ""}
                  </span>
                </button>
              </div>

              <div className="hidden grid-cols-[minmax(0,1fr)_auto] items-center gap-3 border-b border-navy-900/10 py-4 lg:grid">
                <a
                  href={siteConfig.brand.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group min-w-0 focus-visible:ring-2 focus-visible:ring-gold-500/60 focus-visible:outline-none"
                >
                  <span className="block text-xs font-medium tracking-[0.14em] text-gold-700 uppercase lg:text-[11px] lg:tracking-[0.18em]">
                    Instagram
                  </span>
                  <span className="mt-1 block truncate text-[15px] font-medium text-navy-900 transition-colors duration-[400ms] ease-[cubic-bezier(0.66,0.01,0.18,1)] group-hover:text-gold-700 lg:text-sm">
                    {siteConfig.brand.instagramHandle}
                  </span>
                </a>
                <ArrowUpRight
                  aria-hidden="true"
                  className="size-4 text-gold-600/70"
                />
              </div>

              <div className="border-b border-navy-900/10 py-3 lg:py-4">
                <span className="block text-xs font-medium tracking-[0.14em] text-gold-700 uppercase lg:text-[11px] lg:tracking-[0.18em]">
                  Horarios y jurisdicción
                </span>
                <span className="mt-1 block text-[13px] leading-relaxed text-navy-900 sm:text-sm">
                  {siteConfig.brand.jurisdiction} ·{" "}
                  {siteConfig.brand.hours}
                </span>
              </div>
            </div>
          </div>

          <div data-gsap="reveal-up" className="min-w-0 lg:col-span-7">
            <div className="relative overflow-hidden rounded-[4px] border border-[#DCE3ED] bg-white p-4 shadow-[0_12px_32px_rgba(8,20,38,0.05)] min-[360px]:p-5 sm:p-10">
                <span
                  aria-hidden="true"
                  data-boca-edge
                  className="pointer-events-none absolute top-0 left-0 h-px w-[38%] bg-gold-600/60"
                />
                <span
                  aria-hidden="true"
                  data-boca-corner
                  className="pointer-events-none absolute top-3 left-3 size-[22px] border-t border-l border-gold-500/35"
                />
                {readyMessage ? (
                  <div
                    key="confirmation"
                    className="animate-[contact-panel-in_220ms_ease-out] motion-reduce:animate-none"
                  >
                    <span className="inline-flex size-11 items-center justify-center rounded-full bg-emerald-500/10 text-emerald-600">
                      <Check className="size-5" aria-hidden="true" />
                    </span>

                    <p className="mt-5 text-[11px] font-medium tracking-[0.22em] text-gold-700 uppercase">
                      Consulta lista
                    </p>
                    <h3 className="mt-2 font-serif text-2xl leading-snug font-normal text-navy-900 sm:text-[1.75rem]">
                      Revisá y enviá por WhatsApp
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#4A5568]">
                      Dejé el mensaje listo con tus datos. Al abrirlo en
                      WhatsApp podés enviarlo desde tu teléfono, sin volver a
                      escribirlo.
                    </p>

                    <div className="relative mt-6 overflow-hidden rounded-[4px] border border-[#DCE3ED] bg-[#F5F7FA] p-4">
                      <span
                        aria-hidden="true"
                        data-boca-edge
                        className="pointer-events-none absolute top-0 left-0 h-px w-[38%] bg-gold-600/60"
                      />
                      <p className="text-sm font-medium text-navy-950">
                        {form.name.trim()}
                      </p>
                      <p className="mt-1 text-[11px] font-medium tracking-[0.16em] text-gold-700 uppercase">
                        {areaLabel(activeArea)}
                      </p>
                      <p className="mt-2 text-xs text-[#4A5568]">
                        {form.phone.trim()}
                        {trimmedLocality ? ` · ${trimmedLocality}` : null}
                      </p>
                      {trimmedMessage ? (
                        <p className="mt-3 line-clamp-4 text-sm leading-relaxed whitespace-pre-line text-[#4A5568]">
                          {trimmedMessage}
                        </p>
                      ) : null}
                    </div>

                    <a
                      href={whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-6 inline-flex min-h-[52px] w-full touch-manipulation items-center justify-center gap-2.5 rounded-[4px] bg-gold-500 px-6 py-3.5 text-[13px] font-bold tracking-[0.1em] text-navy-950 uppercase transition-colors duration-200 hover:bg-gold-600 hover:text-white focus-visible:ring-2 focus-visible:ring-gold-600/70 focus-visible:ring-offset-2 focus-visible:outline-none"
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
                          : "Copiar mensaje"}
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
                        copyState === "error" ? "text-red-600" : "text-[#4A5568]",
                      )}
                    >
                      {copyState === "copied"
                        ? "Copié el resumen al portapapeles. También podés abrirlo directo en WhatsApp."
                        : copyState === "error"
                          ? "No pude copiarlo automáticamente. Mantené presionado el resumen para copiarlo a mano."
                          : "Este formulario solo arma el mensaje: no guarda tus datos y no envía nada hasta que confirmes en WhatsApp."}
                    </p>
                  </div>
                ) : (
                  <div
                    key="form"
                    className="animate-[contact-panel-in_220ms_ease-out] motion-reduce:animate-none"
                  >
                    <p className="text-[11px] font-medium tracking-[0.22em] text-gold-700 uppercase">
                      Consulta guiada
                    </p>
                    <h3 className="mt-2 font-serif text-2xl leading-snug font-normal text-navy-900 sm:text-[1.75rem]">
                      Prepará tu mensaje
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#4A5568] sm:text-base">
                      Primera evaluación sin costo. Completá tus datos y abrí
                      WhatsApp con el mensaje listo.
                    </p>

                    <form
                      onSubmit={handleSubmit}
                      noValidate
                      className="mt-6"
                    >
                      <fieldset>
                        <legend className={labelClass}>
                          Área de la consulta
                        </legend>
                        <div className="mt-3 flex flex-wrap gap-2">
                          {AREA_OPTIONS.map((option) => {
                            const isActive = activeArea === option.id;

                            return (
                              <button
                                key={option.id}
                                type="button"
                                aria-pressed={isActive}
                                onClick={() => handleAreaSelect(option.id)}
                                className={cn(
                                  "min-h-11 touch-manipulation rounded-[2px] border px-4 py-2 text-[13px] font-medium transition-colors focus-visible:ring-2 focus-visible:ring-navy-900/15 focus-visible:ring-offset-2 focus-visible:outline-none sm:text-sm lg:min-h-0 lg:py-1.5",
                                  isActive
                                    ? "border-navy-900 bg-navy-900 text-white"
                                    : "border-[#C3CEDB] bg-[#F5F7FA] text-[#4A5568] hover:border-navy-900/35 hover:text-navy-950",
                                )}
                              >
                                {option.label}
                              </button>
                            );
                          })}
                        </div>
                      </fieldset>

                      <div className="mt-5 grid gap-4 sm:grid-cols-2">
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
                        className="mt-3 inline-flex min-h-11 touch-manipulation items-center gap-2 rounded-[4px] text-sm font-medium text-gold-700 transition-colors hover:text-navy-950 focus-visible:ring-2 focus-visible:ring-gold-500/60 focus-visible:ring-offset-2 focus-visible:outline-none sm:mt-5 lg:min-h-0"
                      >
                        <Plus
                          className={cn(
                            "size-4 transition-transform duration-200 ease-out",
                            showOptional ? "rotate-45" : null,
                          )}
                          strokeWidth={2}
                          aria-hidden="true"
                        />
                        {showOptional
                          ? "Ocultar detalle opcional"
                          : "Agregar detalle o localidad (opcional)"}
                      </button>

                      <div
                        id="contact-optional"
                        aria-hidden={!showOptional}
                        inert={!showOptional}
                        className={cn(
                          "grid transition-[grid-template-rows,opacity] duration-200 ease-out motion-reduce:transition-none",
                          showOptional
                            ? "grid-rows-[1fr] opacity-100"
                            : "grid-rows-[0fr] opacity-0",
                        )}
                      >
                        <div className="overflow-hidden">
                          <div className="mt-5 grid gap-4 border-t border-[#DCE3ED] pt-5">
                            <div>
                              <label
                                htmlFor="contact-locality"
                                className={labelClass}
                              >
                                Localidad{" "}
                                <span className="font-normal tracking-normal text-[#4A5568]/70 normal-case">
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
                                className={cn(
                                  fieldClass,
                                  "mt-2",
                                  fieldOkClass,
                                )}
                              />
                            </div>

                            <div>
                              <label
                                htmlFor="contact-message"
                                className={labelClass}
                              >
                                Contame brevemente qué ocurrió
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
                        </div>
                      </div>

                      <button
                        type="submit"
                        className="mt-6 inline-flex min-h-[52px] w-full touch-manipulation items-center justify-center gap-2.5 rounded-[4px] bg-navy-900 px-6 py-3.5 text-[13px] font-bold tracking-[0.1em] text-white uppercase transition-colors hover:bg-navy-800 focus-visible:ring-2 focus-visible:ring-navy-900/25 focus-visible:ring-offset-2 focus-visible:outline-none"
                      >
                        <Send
                          className="size-4 text-gold-500"
                          aria-hidden="true"
                        />
                        Preparar mi consulta
                      </button>

                      <p className="mt-3 text-center text-xs leading-relaxed text-[#4A5568]">
                        No se envía nada hasta que confirmes en WhatsApp.
                      </p>
                    </form>
                  </div>
                )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
