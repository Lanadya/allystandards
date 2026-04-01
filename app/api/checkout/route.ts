import { NextRequest, NextResponse } from "next/server";
import { getStripe } from "@/lib/stripe";

const PRODUCTS = {
  dokument: {
    name: "Dokument-Audit",
    description: "WCAG 2.2 AA Konformit\u00e4tspr\u00fcfung f\u00fcr ein Dokument",
    amount: 19900, // €199
  },
  website: {
    name: "Website-Audit",
    description: "WCAG 2.2 A+AA+AAA Audit inkl. KI-Kontextanalyse (bis zu 5 Seiten)",
    amount: 39900, // €399
  },
} as const;

type ProductType = keyof typeof PRODUCTS;

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { productType, url, email } = body;

    if (!productType || !(productType in PRODUCTS)) {
      return NextResponse.json(
        { error: "Ung\u00fcltiger Produkttyp." },
        { status: 400 }
      );
    }

    const product = PRODUCTS[productType as ProductType];
    const stripe = getStripe();
    const origin = request.headers.get("origin") || "https://allystandards.com";

    const session = await stripe.checkout.sessions.create({
      payment_method_types: ["card"],
      line_items: [
        {
          price_data: {
            currency: "eur",
            product_data: {
              name: product.name,
              description: product.description,
            },
            unit_amount: product.amount,
          },
          quantity: 1,
        },
      ],
      mode: "payment",
      success_url: `${origin}/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${origin}/?cancelled=true`,
      metadata: {
        productType,
        url: url || "",
        email: email || "",
      },
    });

    return NextResponse.json({ url: session.url });
  } catch (error: unknown) {
    console.error("Checkout error:", error);
    const message =
      error instanceof Error ? error.message : "Unbekannter Fehler";
    return NextResponse.json(
      { error: `Fehler beim Erstellen der Zahlung: ${message}` },
      { status: 500 }
    );
  }
}
