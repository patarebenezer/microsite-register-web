import { useTranslation } from 'next-i18next';
import SEO from '@components/Seo';

export default function PrivacyPolicyModule() {
  const { i18n } = useTranslation('');

  const renderArrivalOrderAsk = (
    <div className="space-y-5">
      <h1 className="text-xl font-medium">When will my order arrive?</h1>
      <p>
        If you're wondering when your order will arrive, we'll keep you updated
        every step of the way. Here are the details of the order status:
      </p>
      <ul className="list-disc pl-4">
        <li>
          <b>Order has been confirmed.</b> your order is submitted to the
          outlet.
        </li>
        <li>
          <b>Processing your order.</b> The chef is carefully making your order.
        </li>
        <li>
          <b>Looking for delivery courier.</b>
          your order is ready for pick-up by the courier.
        </li>
        <li>
          <b>Courier is on his way to outlet.</b>
          you can check live tracking for courier’s position
        </li>
        <li>
          <b>Courier is on his way to outlet.</b>
          you can check live tracking for courier’s position
        </li>
        <li>
          <b>Order is coming soon.</b>
          your order has been picked up and is on the way.
        </li>
        <li>
          <b>Done! Enjoy your order.</b>
          your order has been received and completed
        </li>
      </ul>
    </div>
  );

  const renderDelaylOrderAsk = (
    <div className="space-y-5">
      <h1 className="text-xl font-medium">
        What factor can cause the delayed in order?
      </h1>
      <p>
        If your order is delayed, we apologize and want to assure you that we
        always do our best to deliver on time. however your order might be
        delayed for some unfortunate situations, such as :
      </p>
      <ul className="list-disc pl-4">
        <li>
          <b>System experience delay in finding a driver.</b> our system relay
          on 3rd party service in find a courier
        </li>
        <li>
          <b>Delay at the outlet due to busy hours.</b> preparing your order may
          take longer than usual.
        </li>
        <li>
          <b>Driver delay due to bad weather or road condition.</b> The courier
          work extra hard to deliver your order, We kindly request your patience
          and understanding in such situations
        </li>
      </ul>
    </div>
  );

  return (
    <>
      <SEO seoTitle="Help" seoDesc="" seoSlug="help" seoLang={i18n.language} />

      <div className="bg-scaffold-100 space-y-8 text-white w-full min-h-[100svh] py-4 px-6 max-w-xl mx-auto text-sm">
        {renderArrivalOrderAsk}

        {renderDelaylOrderAsk}
      </div>
    </>
  );
}
