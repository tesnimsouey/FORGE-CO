import { notFound } from "next/navigation";
import Link from "next/link";
import { getOrderById } from "@/lib/orders";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import SealMark from "@/components/seal-mark";

type Props = {
  params: Promise<{ orderId: string }>;
};

export default async function ConfirmationPage({ params }: Props) {
  const { orderId } = await params;
  const order = await getOrderById(orderId);

  // Same pattern as the product [slug] page: if the id in the URL doesn't
  // match a real order, bail out to the 404 instead of rendering broken UI.
  if (!order) {
    notFound();
  }

  return (
    <>
      <Navbar />
      <main className="flex-1 bg-charcoal text-ash">
        <div className="mx-auto max-w-xl px-6 py-20 text-center">
          <SealMark size={48} />
          <h1 className="mt-6 font-display text-3xl">Order confirmed</h1>
          <p className="mt-2 text-ash/60">
            Thanks, {order.customerName} — batch details are on their way to{" "}
            {order.email}.
          </p>

          <div className="mt-10 divide-y divide-ash/10 border-y border-ash/10 text-left">
            {order.items.map((item) => (
              <div
                key={item.slug}
                className="flex items-center justify-between py-4"
              >
                <div>
                  <p>{item.name}</p>
                  <p className="font-mono text-xs text-ash/40">
                    Qty {item.quantity}
                  </p>
                </div>
                <p className="font-mono text-sm text-brass">
                  ${item.price * item.quantity}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-6 flex items-center justify-between">
            <span className="font-mono text-xs uppercase tracking-widest text-ash/60">
              Total
            </span>
            <span className="font-display text-2xl text-brass">
              ${order.total}
            </span>
          </div>

          <p className="mt-6 font-mono text-xs text-ash/30">
            Order #{order.id.slice(0, 8)}
          </p>

          <Link
            href="/products"
            className="mt-10 inline-block rounded-sm border border-brass px-5 py-2.5 font-mono text-xs uppercase tracking-widest text-brass transition hover:bg-brass hover:text-charcoal"
          >
            Continue shopping
          </Link>
        </div>
      </main>
      <Footer />
    </>
  );
}
