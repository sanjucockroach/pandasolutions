# Content update guide

## Company details

Edit `content/company.ts` to update the phone number, production URL, year, approved email, address, social links or brochure paths. Keep unavailable items as `null` or an empty list.

## Service copy

Edit `content/services.ts`. Keep exactly five school services and five business services unless an approved product requirement changes the scope. Each service requires three capabilities, one distinct image, unique alt text, a CTA label and a WhatsApp topic.

## Images

Place approved replacements under `public/images/`. Update the corresponding `image.src`, `image.alt` and optional focal point in `content/services.ts`. Keep people and devices usefully framed inside circular crops.

## Brochures

Add the approved digital PDFs under `public/brochures/`. Update the `brochures.schools` and `brochures.business` values in `content/company.ts`. Brochure links should be added to the relevant pages only after both the path and file size are confirmed.

## Social links

Add only approved public profiles to `company.socialLinks`, then render them conditionally in the footer.

## WhatsApp messages

General message structure lives in `lib/whatsapp.ts`. Service-specific topics live in `content/services.ts`. Do not include user-entered values in analytics.

## Social preview

Replace `public/og.png` with a 1200x630 image that matches the current site and contains verified text.
