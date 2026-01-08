import React from 'react';

import { useTranslation } from 'next-i18next';

import SEO from '@components/Seo';

import {
  APPROVAL_DATA,
  PERSONAL_DATA_CLOSED,
  PERSONAL_DATA_USED,
  PROTECTION_DATA,
  RETENTION_DATA,
} from './constant';

export default function PrivacyPolicyModule() {
  const { i18n } = useTranslation('');

  const renderDesc = (
    <div className="space-y-2">
      <p>
        We, PT Selera Kreasi Bangsa and/or its subsidiaries and affiliates
        (referred to as &quot;Legit&quot;, &quot;we&quot;, &quot;us&quot;, or
        &quot;our&quot;), value you as our customer and are committed to
        safeguarding the privacy of our customers and users including its
        personal information which you have entrusted us with (&quot;Personal
        Data&quot;).
      </p>
      <p>
        This Privacy Policy (&quot;Policy&quot;) applies to all Users of our
        websites, mobile applications (not limited to User application and
        merchant application), services, and products (together, the &quot;FOOMA
        Platform&quot;), and this Policy describes how we collect, store, use,
        process, retain, transfer, disclose, and protect your Personal Data
        while using FOOMA Platform, unless otherwise covered by a separate
        privacy policy.
      </p>
      <p>
        Please read this Policy thoroughly to ensure that you understand our
        data protection practices. Unless otherwise defined, all capitalised
        terms used in this Policy shall have the same meaning ascribed to them
        in the Terms of Use between you and Legit.
      </p>
    </div>
  );

  const renderAcknowledgment = (
    <div className="space-y-2">
      <h1 className="text-xl font-bold">ACKNOWLEDGEMENT AND CONSENT</h1>
      <p>
        By accepting this Policy, you acknowledge that you have read and
        understood this Policy and you accept all of its terms. In particular,
        you agree and consent to us collecting, storing, using, processing,
        retaining, transferring, and disclosing your Personal Data in accordance
        with this Policy.
      </p>
      <p>
        In circumstances where you provide us with Personal Data relating to
        other individuals (such as Personal Data relating to your spouse, family
        members, friends, or other parties), you represent and warrant that you
        have obtained such individual’s consent for, and hereby consent on
        behalf of such individual to, the collection, use, disclosure and
        processing of his/her Personal Data by us.
      </p>
      <p>
        You may withdraw your consent to any or all collection, use, or
        disclosure of your Personal Data at any time by giving us reasonable
        notice in writing using the contact details stated below. You may also
        withdraw your consent for us to send you certain communications and
        information via “unsubscribe” feature contained in our messages to you.
      </p>
      <p>
        Depending on the circumstances and the nature of the consent which you
        are withdrawing, you must understand and acknowledge that after such
        withdrawal of consent, you may no longer be able to use the FOOMA
        Platform or services. A withdrawal of consent by you may result in the
        termination of your account or your contractual relationship with us,
        with all accrued rights and obligations remaining fully reserved. Upon
        receipt of your notice to withdraw consent for any collection, use, or
        disclosure of your Personal Information, we will inform you of the
        likely consequences of such withdrawal so that you can decide if indeed
        you wish to withdraw consent. applies to all brands managed by the FOOMA
        Group, including the FOOMA LIFESTYLE™ Loyalty Program.
      </p>
    </div>
  );

  const renderProtection = (
    <div className="space-y-2">
      <h1 className="text-xl font-bold">PROTECTION OF YOUR PERSONAL DATA</h1>
      <ul className="list-disc list-inside leading-5 font-medium space-y-2">
        {PROTECTION_DATA.map((field: any, index: number) => (
          <li key={index}>{field.data}</li>
        ))}
      </ul>
    </div>
  );

  const renderPersonal = (
    <div className="space-y-2">
      <h1 className="text-xl font-bold">HOW DO WE COLLECT PERSONAL DATA?</h1>
      <p>
        We and our service providers may collect Personal Data in a number of
        ways, including :
      </p>
      <ul className="list-disc list-inside leading-5 space-y-2">
        <li className="font-medium">Our Offline Services</li>
        <p>
          We may collect Personal Data from you offline, such as when you visit
          one of the outlets we manage, place an order or reservation by
          telephone, contact customer service, or engage with us during
          face-to-face events.
        </p>
        <li className="font-medium">Our Online Services</li>
        <p>
          When making an order or reservation or using the FOOMA LIFESTYLE™ Apps
          service, information is required to identify you, contact you, and
          process your purchases and requests. This information typically
          includes your name, address, telephone number, email address, credit
          card number, and expiration date. You may want your purchase
          transaction with the FOOMA Group to be recognized in the loyalty
          program of a third party that has a relationship with the FOOMA Group.
          To do this, you must provide us with certain verification information
          such as a membership number in third-party programs. We also offer
          special discounts from time to time which may have qualification
          criteria.
        </p>
        <p>
          From time to time, we offer other packages or services that involve
          third parties. If you take part in such a package or service, your
          Personal Data will be shared with the third party to the extent
          necessary to provide that service and process the purchase or request.
        </p>
        <p>
          FOOMA Group may use the information you provide to send offers and
          information about the FOOMA LIFESTYLE™ Membership service and the
          FOOMA Group and certain third parties. Your information will not be
          provided to these third parties but third-party offers will be given
          to FOOMA Group who will manage the distribution.
        </p>
        <li className="font-medium">
          Registration in the FOOMA LIFESTYLE™ Loyalty Program
        </li>
        <p>
          As a customer of the FOOMA Group, you have the opportunity to take
          part in its loyalty program, namely the FOOMA LIFESTYLE™ Loyalty
          Program. Loyalty programs are designed to provide a higher level of
          personalization and service, additional personal information will be
          required. Membership is voluntary. By choosing to register, you have
          agreed to the provision and use of your Personal Data as more
          specifically described in the Terms and Conditions.
        </p>
        <li className="font-medium">Participate in Marketing Initiatives</li>
        <p>
          To register for this service, we ask you to provide us with your email
          address, first name, last name & telephone number. You can unsubscribe
          at any time using the link provided in each email message and you will
          no longer receive email offers and promotions for the specified
          subscription, as the case may be. You can choose to receive email
          offers at any time.
        </p>
      </ul>
    </div>
  );

  const renderPersonalDataUsed = (
    <div className="space-y-2">
      <p>
        We use Personal Data to provide you with various services, to develop
        new offerings, and to protect FOOMA Group and our customers as described
        below. In some cases, we will ask you to provide data to us directly. If
        you do not provide the data we request or prevent us from collecting
        such data, we may not be able to provide the requested service.
      </p>
      <p>
        We use Personal Data for our legitimate business interests, including
        the following :
      </p>
      <ul className="list-disc list-inside leading-5 font-medium space-y-2">
        {PERSONAL_DATA_USED.map((field: any, index: number) => (
          <li key={index}>{field.data}</li>
        ))}
      </ul>

      <p>
        We also use the information we receive in an aggregated and anonymous
        format to generate reports on trends and statistics, such as mobile
        search trends, email open rates by industry, campaign best practices, or
        the number of users who have been known, or clicked on, on our App or
        evaluate or purchase our products and services.
      </p>
      <p>
        The payment information that you provide to us, including credit card
        data, will only be used to facilitate payment for our products and
        services.
      </p>
    </div>
  );

  const renderPersonalDataClosed = (
    <div className="space-y-2">
      <h1 className="text-xl font-bold">
        WHO AND WHERE IS YOUR PERSONAL DATA DISCLOSED?
      </h1>
      <ul className="list-disc list-inside leading-5 font-medium space-y-2">
        {PERSONAL_DATA_CLOSED.map((field: any, index: number) => (
          <li key={index}>{field.data}</li>
        ))}
      </ul>
      <p>
        We store the personal data we collect from you where we have a
        legitimate business need in progress (for example, to provide you with
        the services you have requested or to comply with applicable legal, tax,
        or accounting requirements) or for as long as is necessary for the
        purposes described in this privacy policy.
      </p>
      <p>
        FOOMA Group will make the best efforts to protect your personal data
        from loss or unlawful use by providing technical measures and
        appropriate organizational policies.
      </p>
    </div>
  );

  const renderRetention = (
    <div className="space-y-2">
      <h1 className="text-xl font-bold">RETENTION OF YOUR PERSONAL DATA</h1>
      <ul className="list-disc list-inside leading-5 font-medium space-y-2">
        {RETENTION_DATA.map((field: any, index: number) => (
          <li key={index}>{field.data}</li>
        ))}
      </ul>
      <p>
        In your request, please explain what Personal Data you wish to change,
        whether you want your Personal Data to be hidden from our database or
        other restrictions that you wish to use in the use of your Personal
        Data. For your protection, we only fulfill requests for Personal Data
        associated with the specific email address you used to submit your
        request, and we may need to verify your identity before fulfilling your
        request. We will try to fulfill your request as quickly as possible.
      </p>

      <p>
        Please note that we may need to retain certain information for
        record-keeping purposes and/or to complete any transactions that you
        initiated before requesting change or deletion (for example, when you
        make a purchase or reservation or enter a promotion, you may not be able
        to change or delete your Personal Data. awarded until after completion
        of the purchase, reservation, or promotion). There may also be residual
        information that will remain in our database and other records, which
        will not be deleted. In addition, there may be certain information that
        we may not allow you to review, for legal, security, or other reasons.
      </p>
    </div>
  );

  const renderApproval = (
    <div className="space-y-2">
      <h1 className="text-xl font-bold">APPROVAL</h1>
      <ul className="list-disc list-inside leading-5 font-medium space-y-2">
        {APPROVAL_DATA.map((field: any, index: number) => (
          <li key={index}>{field.data}</li>
        ))}
      </ul>
    </div>
  );

  const renderPrivacyPolicyUpdate = (
    <div className="space-y-2">
      <h1 className="text-xl font-bold">PRIVACY POLICY UPDATES</h1>
      <p>
        We may update or change this Privacy Policy from time to time, to comply
        with the law or to comply with our business requirements that may
        change. When we update our Privacy Notice, we will take appropriate
        steps to notify you, consistently, of the significance of the changes we
        make. Any updates or amendments will be posted on our website or
        application. By continuing to access the website/application, your
        access and your use of us will be subject to these updates and changes.
      </p>
    </div>
  );

  const renderGeneralInformation = (
    <div className="space-y-2">
      <h1 className="text-xl font-bold my-8">GENERAL INFORMATION</h1>
      <p>
        For the purposes of this notification, the FOOMA Group includes all
        direct and indirect subsidiaries and companies related to the FOOMA
        Group from time to time and anywhere in Indonesia. Further information
        about the FOOMA Group can be obtained from :
      </p>
      <div className="space-y-4">
        <h1 className="text-xl font-bold my-8">Head Office FOOMA Group</h1>
        <p>
          Gandaria 8 Office Tower Lantai 29 #A & D, Kby. Lama, Kota Jakarta
          Selatan, DKI Jakarta 12240
        </p>
        <div>
          E. <a className="text-gray-500 underline">help@fooma.co.id</a>
        </div>
        <p>T. +62 817-831-363</p>
      </div>
    </div>
  );

  return (
    <>
      <SEO
        seoTitle="Partnership Register | Privacy Policy"
        seoDesc=""
        seoSlug="privacy-policy"
        seoLang={i18n.language}
      />
      <div className="bg-scaffold-100 space-y-8 text-white w-full min-h-[100svh] py-4 px-6 max-w-xl mx-auto text-sm">
        {renderDesc}

        {renderAcknowledgment}

        {renderProtection}

        {renderPersonal}

        {renderPersonalDataUsed}

        {renderPersonalDataClosed}

        {renderRetention}

        {renderApproval}

        {renderPrivacyPolicyUpdate}

        {renderGeneralInformation}
      </div>
    </>
  );
}
