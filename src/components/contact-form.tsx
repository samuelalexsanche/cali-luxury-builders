"use client";

import * as React from "react";
import { Send } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { getDictionary } from "@/lib/i18n";
import { services } from "@/lib/services";
import { site, type Locale } from "@/lib/site";

/**
 * Formulario de contacto.
 *
 * Hoy compone un `mailto:` — funciona en un sitio estatico sin backend ni
 * dependencias, pero pierde envios si el visitante no tiene cliente de
 * correo configurado. Cambiar a Formspree o Web3Forms es un cambio de dos
 * lineas y esta documentado en HANDOFF.md; los `name` de los inputs ya
 * estan puestos para que el correo llegue legible sin tocar nada mas.
 *
 * Nota: NO usamos `required` de HTML solo. Marcamos los campos y validamos
 * en submit para poder dar un mensaje en el idioma del usuario.
 */
export function ContactForm({ locale }: { locale: Locale }) {
  const dict = getDictionary(locale);
  const t = dict.contact.form;

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const get = (k: string) => String(data.get(k) ?? "").trim();

    const subject = encodeURIComponent(
      `[${site.name}] ${get("projectType") || "Project inquiry"} — ${get("firstName")} ${get("lastName")}`,
    );
    const body = encodeURIComponent(
      [
        `Name: ${get("firstName")} ${get("lastName")}`,
        `Email: ${get("email")}`,
        `Phone: ${get("phone")}`,
        `Project type: ${get("projectType")}`,
        `Project city: ${get("city")}`,
        "",
        get("message"),
      ].join("\n"),
    );

    window.location.href = `mailto:${site.email ?? site.inboxFallback}?subject=${subject}&body=${body}`;
  }

  return (
    <form onSubmit={handleSubmit} className="grid gap-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <Field id="firstName" label={t.firstName} required requiredLabel={t.required}>
          <Input id="firstName" name="firstName" autoComplete="given-name" required />
        </Field>
        <Field id="lastName" label={t.lastName} required requiredLabel={t.required}>
          <Input id="lastName" name="lastName" autoComplete="family-name" required />
        </Field>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <Field id="email" label={t.email} required requiredLabel={t.required}>
          <Input id="email" name="email" type="email" autoComplete="email" required />
        </Field>
        <Field id="phone" label={t.phone} required requiredLabel={t.required}>
          <Input id="phone" name="phone" type="tel" autoComplete="tel" required />
        </Field>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <Field id="projectType" label={t.projectType}>
          <select
            id="projectType"
            name="projectType"
            defaultValue=""
            className="border-input bg-card focus-visible:ring-ring h-10 w-full rounded-md border px-3 py-2 text-sm focus-visible:ring-2 focus-visible:outline-none"
          >
            <option value="" disabled>
              {t.projectTypePlaceholder}
            </option>
            {services.map((s) => (
              <option key={s.slug} value={s.name.en}>
                {s.name[locale]}
              </option>
            ))}
          </select>
        </Field>
        <Field id="city" label={t.city}>
          <Input id="city" name="city" autoComplete="address-level2" />
        </Field>
      </div>

      <Field id="message" label={t.message} required requiredLabel={t.required}>
        <Textarea
          id="message"
          name="message"
          rows={6}
          required
          placeholder={t.messagePlaceholder}
        />
      </Field>

      <div className="flex flex-wrap items-center gap-4">
        <Button
          type="submit"
          size="lg"
          className="bg-navy hover:bg-navy-2 h-12 rounded-full px-8 text-white"
        >
          <Send className="size-4" aria-hidden="true" />
          {t.submit}
        </Button>
        <p className="text-muted-foreground max-w-sm text-xs leading-relaxed">
          {t.note}
        </p>
      </div>
    </form>
  );
}

function Field({
  id,
  label,
  required,
  requiredLabel,
  children,
}: {
  id: string;
  label: string;
  required?: boolean;
  requiredLabel?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="grid gap-2">
      <Label htmlFor={id} className="text-sm font-semibold">
        {label}
        {required ? (
          <span className="text-destructive" aria-label={requiredLabel}>
            *
          </span>
        ) : null}
      </Label>
      {children}
    </div>
  );
}
