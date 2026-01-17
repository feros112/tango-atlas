---
description: Guía de implementación y prueba para Integración de Pagos con Stripe
---

# Fase 4: Integración de Pagos con Stripe

Esta guía detalla el progreso y los pasos necesarios para validar y completar la integración de pagos en TangoAtlas.

## 1. Estado de la Implementación

Se han completado los cimientos técnicos para dos flujos principales:

### A. Suscripciones (Tango Pro)
Permite a los usuarios actualizar su cuenta a un plan pagado (recursivo).
- **Endpoint:** `app/api/stripe/checkout/route.ts` - Crea la sesión de pago.
- **Frontend:** Pricing Page (`app/pricing/page.tsx`) integrada con el botón de suscripción.
- **Webhooks:** `app/api/webhooks/stripe/route.ts` - Escucha `checkout.session.completed` y actualiza la BD.
- **Portal de Cliente:** `app/api/stripe/portal/route.ts` - Permite gestionar la suscripción.

### B. Marketplace (Stripe Connect)
Permite a profesionales (maestros/organizadores) recibir pagos directos con comisión para la plataforma.
- **Onboarding:** `app/api/stripe/connect/route.ts` - Crea cuentas Express para vendedores.
- **UI:** Se agregó la sección "Monetización & Pagos" en `SettingsPage`.
- **Split Payments:** `app/api/stripe/payment-intent/route.ts` - Crea intentos de pago dividiendo los fondos (90% Pro / 10% Plataforma).

## 2. Configuración Requerida (Acción del Usuario)

Para que el sistema funcione, debes configurar las siguientes variables en tu archivo `.env`:

1.  **STRIPE_SECRET_KEY**: `sk_test_...` (Dashboard > Developers > API Keys)
2.  **NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY**: `pk_test_...`
3.  **STRIPE_WEBHOOK_SECRET**: `whsec_...` (Dashboard > Developers > Webhooks > Add local listener or URL)
4.  **TANGO_PRO_PRICE_ID**: El ID del precio (ej. `price_...`) creado en Stripe Products. *Nota: Actualmente está hardcodeado en `PricingPage` como `price_H5ggYJD9b9`. Asegúrate de actualizarlo o moverlo a una variable de entorno.*

## 3. Guía de Pruebas

### Prueba 1: Suscribirse a Tango Pro
1.  Ve a `/pricing`.
2.  Haz clic en "Suscribirme a Tango Pro".
3.  Deberías ser redirigido a Stripe Checkout.
4.  Completa el pago con datos de prueba (4242 4242...).
5.  Al volver, tu usuario debería tener `subscriptionTier: "PRO"` (verifica en BD o logs).

### Prueba 2: Conectar Cuenta Profesional
1.  Ve a `/me/settings`.
2.  Busca la sección "Monetización & Pagos".
3.  Haz clic en "Conectar Stripe".
4.  Completa el onboarding de Stripe Express (usa 000-00-0000 para SSN y fecha de nacimiento de prueba).
5.  Al volver, el botón debería decir "Administrar Pagos" y mostrar "Conectado".

### Prueba 3: Reserva de Servicio (Próximamente)
1.  Como usuario "Bailarín", busca un servicio en el Marketplace.
2.  Inicia una reserva.
3.  El sistema generará un `PaymentIntent` que divide el pago automáticamente.

## 4. Notas Técnicas

- **Base de Datos:** Se agregaron `stripeCustomerId` (User) y `stripeConnectAccountId` (TangoProfile).
- **Seguridad:** Los webhooks verifican la firma de Stripe.
- **Manejo de Errores UI:** Se usan Toasts para feedback inmediato al usuario.

## 5. Próximos Pasos Inmediatos
- [ ] Incorporar el flujo de pago en el componente de "Reserva" del Marketplace (`app/marketplace`).
- [ ] Validar flujos en entorno de Deploy (Production).
