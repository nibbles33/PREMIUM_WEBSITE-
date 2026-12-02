// Privacy policy content ported from premiumib.com — recommend legal review before this is treated as final for the new domain/site.

import type { Metadata } from "next";
import { renewalDocumentsPrivacyVisible } from "@/lib/quote/fastLane";
import { buildPageMetadata } from "@/lib/seo";
import Link from "next/link";
import Header from "@/components/Header";
import RevealOnScroll from "@/components/RevealOnScroll";

export const dynamic = "force-dynamic";

export const metadata: Metadata = buildPageMetadata({
  title: "Privacy Policy | Premium Insurance Brokers",
  description:
    "Privacy Policy for Premium Insurance Brokers — how we collect, use, and protect your personal information.",
  path: "/privacy-policy/",
});

export default function PrivacyPolicyPage() {
  return (
    <>
      <Header />
      <main>
        <section
          className="border-b border-border bg-offwhite"
          aria-labelledby="privacy-hero-heading"
        >
          <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8 lg:py-20 xl:max-w-7xl">
            <RevealOnScroll>
              <div className="max-w-2xl">
                <h1
                  id="privacy-hero-heading"
                  className="text-[2.25rem] font-medium leading-[1.08] tracking-[-0.02em] text-charcoal sm:text-5xl sm:leading-[1.06]"
                >
                  Privacy Policy
                </h1>
                <p className="mt-4 text-[15px] text-secondary sm:text-base">
                  Last updated: November 15, 2026
                </p>
              </div>
            </RevealOnScroll>
          </div>
        </section>

        <section className="border-b border-border bg-white py-14 sm:py-16 lg:py-20">
          <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
            <RevealOnScroll>
              <div className="space-y-10 text-[15px] leading-relaxed text-secondary sm:text-base">
                <p>
                  This Privacy Policy describes Our policies and procedures on
                  the collection, use and disclosure of Your information when
                  You use the Service and tells You about Your privacy rights
                  and how the law protects You.
                </p>
                <p>
                  We use Your Personal data to provide and improve the Service.
                  By using the Service, You agree to the collection and use of
                  information in accordance with this Privacy Policy. This
                  Privacy Policy has been created with the help of the Privacy
                  Policy Generator.
                </p>

                <section aria-labelledby="privacy-interp-heading">
                  <h2
                    id="privacy-interp-heading"
                    className="text-xl font-medium tracking-tight text-charcoal sm:text-2xl"
                  >
                    Interpretation and Definitions
                  </h2>
                  <h3 className="mt-6 text-lg font-medium text-charcoal">
                    Interpretation
                  </h3>
                  <p className="mt-3">
                    The words of which the initial letter is capitalized have
                    meanings defined under the following conditions. The
                    following definitions shall have the same meaning regardless
                    of whether they appear in singular or in plural.
                  </p>
                  <h3 className="mt-6 text-lg font-medium text-charcoal">
                    Definitions
                  </h3>
                  <p className="mt-3">
                    For the purposes of this Privacy Policy:
                  </p>
                  <ul className="mt-4 list-disc space-y-3 pl-5">
                    <li>
                      <strong className="font-medium text-charcoal">
                        Account
                      </strong>{" "}
                      means a unique account created for You to access our
                      Service or parts of our Service.
                    </li>
                    <li>
                      <strong className="font-medium text-charcoal">
                        Affiliate
                      </strong>{" "}
                      means an entity that controls, is controlled by or is under
                      common control with a party, where &quot;control&quot;
                      means ownership of 50% or more of the shares, equity
                      interest or other securities entitled to vote for election
                      of directors or other managing authority.
                    </li>
                    <li>
                      <strong className="font-medium text-charcoal">
                        Company
                      </strong>{" "}
                      (referred to as either &quot;the Company&quot;,
                      &quot;We&quot;, &quot;Us&quot; or &quot;Our&quot; in this
                      Agreement) refers to Premium Insurance Brokers 3063 Dougall
                      Ave. Windsor, Ontario N9E 1S3.
                    </li>
                    <li>
                      <strong className="font-medium text-charcoal">
                        Cookies
                      </strong>{" "}
                      are small files that are placed on Your computer, mobile
                      device or any other device by a website, containing the
                      details of Your browsing history on that website among its
                      many uses.
                    </li>
                    <li>
                      <strong className="font-medium text-charcoal">
                        Country
                      </strong>{" "}
                      refers to: Ontario, Canada
                    </li>
                    <li>
                      <strong className="font-medium text-charcoal">
                        Device
                      </strong>{" "}
                      means any device that can access the Service such as a
                      computer, a cellphone or a digital tablet.
                    </li>
                    <li>
                      <strong className="font-medium text-charcoal">
                        Personal Data
                      </strong>{" "}
                      is any information that relates to an identified or
                      identifiable individual.
                    </li>
                    <li>
                      <strong className="font-medium text-charcoal">
                        Service
                      </strong>{" "}
                      refers to the Website.
                    </li>
                    <li>
                      <strong className="font-medium text-charcoal">
                        Service Provider
                      </strong>{" "}
                      means any natural or legal person who processes the data on
                      behalf of the Company. It refers to third-party companies
                      or individuals employed by the Company to facilitate the
                      Service, to provide the Service on behalf of the Company,
                      to perform services related to the Service or to assist the
                      Company in analyzing how the Service is used.
                    </li>
                    <li>
                      <strong className="font-medium text-charcoal">
                        Usage Data
                      </strong>{" "}
                      refers to data collected automatically, either generated by
                      the use of the Service or from the Service infrastructure
                      itself (for example, the duration of a page visit).
                    </li>
                    <li>
                      <strong className="font-medium text-charcoal">
                        Website
                      </strong>{" "}
                      refers to Premium Insurance Brokers, accessible from
                      premiumib.com
                    </li>
                    <li>
                      <strong className="font-medium text-charcoal">You</strong>{" "}
                      means the individual accessing or using the Service, or the
                      company, or other legal entity on behalf of which such
                      individual is accessing or using the Service, as
                      applicable.
                    </li>
                  </ul>
                </section>

                <section aria-labelledby="privacy-collect-heading">
                  <h2
                    id="privacy-collect-heading"
                    className="text-xl font-medium tracking-tight text-charcoal sm:text-2xl"
                  >
                    Collecting and Using Your Personal Data
                  </h2>
                  <h3 className="mt-6 text-lg font-medium text-charcoal">
                    Types of Data Collected
                  </h3>
                  <h4 className="mt-5 text-base font-medium text-charcoal">
                    Personal Data
                  </h4>
                  <p className="mt-3">
                    While using Our Service, We may ask You to provide Us with
                    certain personally identifiable information that can be used
                    to contact or identify You. Personally identifiable
                    information may include, but is not limited to:
                  </p>
                  <ul className="mt-3 list-disc space-y-1.5 pl-5">
                    <li>Email address</li>
                    <li>First name and last name</li>
                    <li>Phone number</li>
                    <li>Usage Data</li>
                  </ul>

                  <h4 className="mt-6 text-base font-medium text-charcoal">
                    Usage Data
                  </h4>
                  <p className="mt-3">
                    When You allow Analytics cookies through our Cookie
                    Preferences controls, Usage Data may be collected by Google
                    Analytics 4 (configured through Google Tag Manager) to help
                    Us understand aggregate site usage. Usage Data may include
                    information such as approximate location derived from IP
                    address, browser type, pages visited, referring URLs, device
                    type, and similar diagnostic information. Optional experience
                    analytics (Microsoft Clarity) may record interaction and
                    layout behaviour when You allow Experience cookies. These
                    optional tools do not run until You opt in, and You may
                    reject them.
                  </p>
                  <p className="mt-3">
                    We configure our analytics instrumentation so that form
                    fields such as names, email addresses, phone numbers,
                    messages, quote answers, and resume uploads are not
                    intentionally sent as analytics event parameters. Session
                    recordings, where enabled, are configured with form masking;
                    however, no website can guarantee that every third-party
                    vendor behaviour is error-free, so You should not enter
                    sensitive information outside the intended form fields.
                  </p>

                  <h4
                    id="google-maps-platform"
                    className="mt-6 text-base font-medium text-charcoal"
                  >
                    Google Maps Platform
                  </h4>
                  <p className="mt-3">
                    This website displays Google Maps Platform content,
                    including the Google rating and reviews for our business,
                    using the Places API. The rating and review text are
                    requested from our servers with a fixed place identifier. We
                    do not send your name, email address, phone number, or form
                    contents with that request.
                  </p>
                  <p className="mt-3">
                    When reviews are shown, your browser loads reviewer profile
                    photos from Google (such as googleusercontent.com). It also
                    opens Google when you follow a reviewer profile, “View on
                    Google Maps”, “Report”, or our Google Business Profile
                    link. Google then receives the technical information that
                    accompanies those requests, such as your IP address.
                    Google’s handling of that information is described in the{" "}
                    <a
                      href="https://policies.google.com/privacy"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-charcoal underline decoration-gold/60 underline-offset-4 hover:decoration-gold"
                    >
                      Google Privacy Policy
                    </a>
                    , which is incorporated into this Privacy Policy by
                    reference.
                  </p>
                  <p className="mt-3">
                    This Google Maps Platform disclosure is pending professional
                    legal review.
                  </p>

                  <h4
                    id="cookies-and-preferences"
                    className="mt-6 text-base font-medium text-charcoal"
                  >
                    Cookies, Local Storage, and Preferences
                  </h4>
                  <p className="mt-3">
                    We use first-party storage and optional third-party
                    technologies as described below. Non-essential analytics and
                    experience tools follow Your consent choices. You can Accept
                    All, Reject Non-Essential, or set Preferences on first visit,
                    and You can reopen{" "}
                    <strong className="font-medium text-charcoal">
                      Cookie Preferences
                    </strong>{" "}
                    from the website footer at any time. Rejecting non-essential
                    technologies does not prevent You from browsing the site or
                    using Contact, Quote, or Careers forms.
                  </p>
                  <p className="mt-3">
                    This section describes the current website implementation and
                    is provided for transparency. It is not legal advice. Owner /
                    legal review is recommended before treating this as final
                    regulatory disclosure.
                  </p>
                  <ul className="mt-3 list-disc space-y-3 pl-5">
                    <li>
                      <strong className="font-medium text-charcoal">
                        Necessary / Functional storage
                      </strong>
                      <br />
                      Administered by: Us
                      <br />
                      Purpose: Required for core site operation. Includes the
                      first-party consent record (
                      <code className="text-[13px]">pib_consent</code>
                      ) that stores Your cookie preferences (version, analytics,
                      experience, timestamp) for about 180 days, and Quote draft
                      progress stored in browser{" "}
                      <code className="text-[13px]">sessionStorage</code> under
                      keys such as{" "}
                      <code className="text-[13px]">quote-flow-{"{category}"}</code>{" "}
                      so an in-progress Quote is not lost if You refresh or
                      navigate briefly. Quote draft storage is functional, not
                      analytics, and is cleared after a successful Quote
                      submission. Necessary storage remains available regardless
                      of Analytics or Experience consent.
                    </li>
                    <li>
                      <strong className="font-medium text-charcoal">
                        Analytics (optional)
                      </strong>
                      <br />
                      Administered by: Google (Google Tag Manager and Google
                      Analytics 4)
                      <br />
                      Purpose: Aggregate measurement of page views and selected
                      interaction events (for example product discovery, quote
                      funnel steps, and successful form submissions without form
                      field contents). Loads only when Analytics consent is
                      granted. Advertising / remarketing tags are not part of the
                      current implementation. Google Consent Mode defaults keep
                      analytics storage denied until You opt in.
                    </li>
                    <li>
                      <strong className="font-medium text-charcoal">
                        Experience / behaviour analytics (optional)
                      </strong>
                      <br />
                      Administered by: Microsoft Clarity
                      <br />
                      Purpose: Helps Us understand layout and usability issues
                      through session insights. Loads only when Experience
                      consent is granted. Form inputs and sensitive application
                      areas are configured for masking; we do not intentionally
                      capture resume contents or free-text application answers in
                      analytics events.
                    </li>
                  </ul>
                  <p className="mt-3">
                    We do not currently use a separate Marketing cookie category
                    because advertising pixels and remarketing tags are not
                    installed. If marketing technologies are added later, this
                    policy and the preference controls should be updated before
                    those tools are enabled.
                  </p>
                </section>

                <section aria-labelledby="privacy-use-heading">
                  <h2
                    id="privacy-use-heading"
                    className="text-xl font-medium tracking-tight text-charcoal sm:text-2xl"
                  >
                    Use of Your Personal Data
                  </h2>
                  <p className="mt-4">
                    The Company may use Personal Data for the following purposes:
                  </p>
                  <ul className="mt-3 list-disc space-y-2.5 pl-5">
                    <li>
                      <strong className="font-medium text-charcoal">
                        To provide and maintain our Service
                      </strong>
                      , including to monitor the usage of our Service.
                    </li>
                    <li>
                      <strong className="font-medium text-charcoal">
                        To manage Your Account:
                      </strong>{" "}
                      to manage Your registration as a user of the Service. The
                      Personal Data You provide can give You access to different
                      functionalities of the Service that are available to You as
                      a registered user.
                    </li>
                    <li>
                      <strong className="font-medium text-charcoal">
                        For the performance of a contract:
                      </strong>{" "}
                      the development, compliance and undertaking of the purchase
                      contract for the products, items or services You have
                      purchased or of any other contract with Us through the
                      Service.
                    </li>
                    <li>
                      <strong className="font-medium text-charcoal">
                        To contact You:
                      </strong>{" "}
                      To contact You by email, telephone calls, SMS, or other
                      equivalent forms of electronic communication, such as a
                      mobile application&apos;s push notifications regarding
                      updates or informative communications related to the
                      functionalities, products or contracted services, including
                      the security updates, when necessary or reasonable for their
                      implementation.
                    </li>
                    <li>
                      <strong className="font-medium text-charcoal">
                        To provide You
                      </strong>{" "}
                      with news, special offers and general information about
                      other goods, services and events which we offer that are
                      similar to those that you have already purchased or
                      enquired about unless You have opted not to receive such
                      information.
                    </li>
                    <li>
                      <strong className="font-medium text-charcoal">
                        To manage Your requests:
                      </strong>{" "}
                      To attend and manage Your requests to Us.
                    </li>
                    <li>
                      <strong className="font-medium text-charcoal">
                        For business transfers:
                      </strong>{" "}
                      We may use Your information to evaluate or conduct a
                      merger, divestiture, restructuring, reorganization,
                      dissolution, or other sale or transfer of some or all of
                      Our assets, whether as a going concern or as part of
                      bankruptcy, liquidation, or similar proceeding, in which
                      Personal Data held by Us about our Service users is among
                      the assets transferred.
                    </li>
                    <li>
                      <strong className="font-medium text-charcoal">
                        For other purposes
                      </strong>
                      : We may use Your information for other purposes, such as
                      data analysis, identifying usage trends, determining the
                      effectiveness of our promotional campaigns and to evaluate
                      and improve our Service, products, services, marketing and
                      your experience.
                    </li>
                    <li>
                      <strong className="font-medium text-charcoal">
                        SMS consent
                      </strong>{" "}
                      is not shared with third parties or affiliates for marketing
                      purposes.
                    </li>
                  </ul>
                  <p className="mt-4">
                    We may share Your personal information{" "}
                    <strong className="font-medium text-charcoal">
                      With Your Consent
                    </strong>{" "}
                    in the following situations:
                  </p>
                  <ul className="mt-3 list-disc space-y-2.5 pl-5">
                    <li>
                      <strong className="font-medium text-charcoal">
                        With Service Providers:
                      </strong>{" "}
                      We may share Your personal information with Service
                      Providers to monitor and analyze the use of our Service, to
                      contact You.
                    </li>
                    <li>
                      <strong className="font-medium text-charcoal">
                        For business transfers:
                      </strong>{" "}
                      We may share or transfer Your personal information in
                      connection with, or during negotiations of, any merger, sale
                      of Company assets, financing, or acquisition of all or a
                      portion of Our business to another company.
                    </li>
                    <li>
                      <strong className="font-medium text-charcoal">
                        With Affiliates:
                      </strong>{" "}
                      We may share Your information with Our affiliates, in which
                      case we will require those affiliates to honor this Privacy
                      Policy. Affiliates include Our parent company and any other
                      subsidiaries, joint venture partners or other companies that
                      We control or that are under common control with Us.
                    </li>
                    <li>
                      <strong className="font-medium text-charcoal">
                        With business partners:
                      </strong>{" "}
                      We may share Your information with Our business partners to
                      offer You certain products, services or promotions.
                    </li>
                    <li>
                      <strong className="font-medium text-charcoal">
                        With other users:
                      </strong>{" "}
                      when You share personal information or otherwise interact in
                      the public areas with other users, such information may be
                      viewed by all users and may be publicly distributed outside.
                    </li>
                  </ul>
                </section>

                <section aria-labelledby="privacy-retention-heading">
                  <h2
                    id="privacy-retention-heading"
                    className="text-xl font-medium tracking-tight text-charcoal sm:text-2xl"
                  >
                    Retention of Your Personal Data
                  </h2>
                  <p className="mt-4">
                    The Company will retain Your Personal Data only for as long
                    as is necessary for the purposes set out in this Privacy
                    Policy. We will retain and use Your Personal Data to the
                    extent necessary to comply with our legal obligations (for
                    example, if we are required to retain your data to comply
                    with applicable laws), resolve disputes, and enforce our
                    legal agreements and policies.
                  </p>
                  <p className="mt-3">
                    The Company will also retain Usage Data for internal analysis
                    purposes. Usage Data is generally retained for a shorter
                    period of time, except when this data is used to strengthen
                    the security or to improve the functionality of Our Service,
                    or We are legally obligated to retain this data for longer
                    time periods.
                  </p>
                </section>

                <section aria-labelledby="privacy-transfer-heading">
                  <h2
                    id="privacy-transfer-heading"
                    className="text-xl font-medium tracking-tight text-charcoal sm:text-2xl"
                  >
                    Transfer of Your Personal Data
                  </h2>
                  <p className="mt-4">
                    Your information, including Personal Data, is processed at
                    the Company&apos;s operating offices and in any other places
                    where the parties involved in the processing are located. It
                    means that this information may be transferred to — and
                    maintained on — computers located outside of Your state,
                    province, country or other governmental jurisdiction where
                    the data protection laws may differ than those from Your
                    jurisdiction.
                  </p>
                  <p className="mt-3">
                    Your consent to this Privacy Policy followed by Your
                    submission of such information represents Your agreement to
                    that transfer.
                  </p>
                  <p className="mt-3">
                    The Company will take all steps reasonably necessary to
                    ensure that Your data is treated securely and in accordance
                    with this Privacy Policy and no transfer of Your Personal
                    Data will take place to an organization or a country unless
                    there are adequate controls in place including the security of
                    Your data and other personal information.
                  </p>
                </section>

                <section aria-labelledby="privacy-delete-heading">
                  <h2
                    id="privacy-delete-heading"
                    className="text-xl font-medium tracking-tight text-charcoal sm:text-2xl"
                  >
                    Delete Your Personal Data
                  </h2>
                  <p className="mt-4">
                    You have the right to delete or request that We assist in
                    deleting the Personal Data that We have collected about You.
                  </p>
                  <p className="mt-3">
                    Our Service may give You the ability to delete certain
                    information about You from within the Service.
                  </p>
                  <p className="mt-3">
                    You may update, amend, or delete Your information at any time
                    by signing in to Your Account, if you have one, and visiting
                    the account settings section that allows you to manage Your
                    personal information. You may also contact Us to request
                    access to, correct, or delete any personal information that
                    You have provided to Us.
                  </p>
                  <p className="mt-3">
                    Please note, however, that We may need to retain certain
                    information when we have a legal obligation or lawful basis to
                    do so.
                  </p>
                </section>

                <section aria-labelledby="privacy-disclosure-heading">
                  <h2
                    id="privacy-disclosure-heading"
                    className="text-xl font-medium tracking-tight text-charcoal sm:text-2xl"
                  >
                    Disclosure of Your Personal Data
                  </h2>
                  <h3 className="mt-5 text-lg font-medium text-charcoal">
                    Business Transactions
                  </h3>
                  <p className="mt-3">
                    If the Company is involved in a merger, acquisition or asset
                    sale, Your Personal Data may be transferred. We will provide
                    notice before Your Personal Data is transferred and becomes
                    subject to a different Privacy Policy.
                  </p>
                  <h3 className="mt-5 text-lg font-medium text-charcoal">
                    Law enforcement
                  </h3>
                  <p className="mt-3">
                    Under certain circumstances, the Company may be required to
                    disclose Your Personal Data if required to do so by law or in
                    response to valid requests by public authorities (e.g. a court
                    or a government agency).
                  </p>
                  <h3 className="mt-5 text-lg font-medium text-charcoal">
                    Other legal requirements
                  </h3>
                  <p className="mt-3">
                    The Company may disclose Your Personal Data in the good faith
                    belief that such action is necessary to:
                  </p>
                  <ul className="mt-3 list-disc space-y-1.5 pl-5">
                    <li>Comply with a legal obligation</li>
                    <li>
                      Protect and defend the rights or property of the Company
                    </li>
                    <li>
                      Prevent or investigate possible wrongdoing in connection
                      with the Service
                    </li>
                    <li>
                      Protect the personal safety of Users of the Service or the
                      public
                    </li>
                    <li>Protect against legal liability</li>
                  </ul>
                </section>

                <section aria-labelledby="privacy-security-heading">
                  <h2
                    id="privacy-security-heading"
                    className="text-xl font-medium tracking-tight text-charcoal sm:text-2xl"
                  >
                    Security of Your Personal Data
                  </h2>
                  <p className="mt-4">
                    The security of Your Personal Data is important to Us, but
                    remember that no method of transmission over the Internet, or
                    method of electronic storage is 100% secure. While We strive
                    to use commercially acceptable means to protect Your Personal
                    Data, We cannot guarantee its absolute security.
                  </p>
                </section>

                <section aria-labelledby="privacy-children-heading">
                  <h2
                    id="privacy-children-heading"
                    className="text-xl font-medium tracking-tight text-charcoal sm:text-2xl"
                  >
                    Children&apos;s Privacy
                  </h2>
                  <p className="mt-4">
                    Our Service does not address anyone under the age of 13. We
                    do not knowingly collect personally identifiable information
                    from anyone under the age of 13. If You are a parent or
                    guardian and You are aware that Your child has provided Us
                    with Personal Data, please contact Us. If We become aware that
                    We have collected Personal Data from anyone under the age of
                    13 without verification of parental consent, We take steps to
                    remove that information from Our servers.
                  </p>
                  <p className="mt-3">
                    If We need to rely on consent as a legal basis for processing
                    Your information and Your country requires consent from a
                    parent, We may require Your parent&apos;s consent before We
                    collect and use that information.
                  </p>
                </section>

                <section aria-labelledby="privacy-links-heading">
                  <h2
                    id="privacy-links-heading"
                    className="text-xl font-medium tracking-tight text-charcoal sm:text-2xl"
                  >
                    Links to Other Websites
                  </h2>
                  <p className="mt-4">
                    Our Service may contain links to other websites that are not
                    operated by Us. If You click on a third party link, You will
                    be directed to that third party&apos;s site. We strongly
                    advise You to review the Privacy Policy of every site You
                    visit.
                  </p>
                  <p className="mt-3">
                    We have no control over and assume no responsibility for the
                    content, privacy policies or practices of any third party
                    sites or services.
                  </p>
                </section>

                <section aria-labelledby="privacy-changes-heading">
                  <h2
                    id="privacy-changes-heading"
                    className="text-xl font-medium tracking-tight text-charcoal sm:text-2xl"
                  >
                    Changes to this Privacy Policy
                  </h2>
                  <p className="mt-4">
                    We may update Our Privacy Policy from time to time. We will
                    notify You of any changes by posting the new Privacy Policy
                    on this page.
                  </p>
                  <p className="mt-3">
                    We will let You know via email and/or a prominent notice on
                    Our Service, prior to the change becoming effective and
                    update the &quot;Last updated&quot; date at the top of this
                    Privacy Policy.
                  </p>
                  <p className="mt-3">
                    You are advised to review this Privacy Policy periodically for
                    any changes. Changes to this Privacy Policy are effective when
                    they are posted on this page.
                  </p>
                </section>

                <section aria-labelledby="privacy-sms-heading">
                  <h2
                    id="privacy-sms-heading"
                    className="text-xl font-medium tracking-tight text-charcoal sm:text-2xl"
                  >
                    SMS Terms &amp; Conditions
                  </h2>
                  <p className="mt-4">
                    By opting into SMS from a web form or other medium, you are
                    agreeing to receive SMS messages from Premium Insurance
                    Brokers. This includes SMS messages for appointment
                    scheduling, appointment reminders, post-visit instructions,
                    notifications, and billing notifications. Message frequency
                    varies. Message and data rates may apply. Message HELP for
                    help. Reply STOP to any message to opt out.
                  </p>
                  <ul className="mt-3 list-disc space-y-1.5 pl-5">
                    <li>Messaging frequency may vary.</li>
                    <li>Message and data rates may apply.</li>
                    <li>To opt out at any time, text STOP.</li>
                    <li>
                      For assistance, text HELP or visit our website at
                      premiumib.com.
                    </li>
                  </ul>
                </section>

                {renewalDocumentsPrivacyVisible() ? (
                  <section aria-labelledby="privacy-documents-heading">
                    <h2
                      id="privacy-documents-heading"
                      className="text-xl font-medium tracking-tight text-charcoal sm:text-2xl"
                    >
                      Documents you upload
                    </h2>
                    <p className="mt-4">
                      If you choose to upload your current insurance policy or
                      renewal documents through our website, we use them only to
                      review your coverage and prepare options for you.
                    </p>
                    <ul className="mt-3 list-disc space-y-1.5 pl-5">
                      <li>Your files are sent over an encrypted connection and stored privately in Canada.</li>
                      <li>They are accessible only to authorized Premium Insurance Brokers staff, and each access is logged.</li>
                      <li>If we don&apos;t place coverage for you, uploaded documents are deleted automatically 90 days after your request is closed.</li>
                      <li>If you become a client, we keep your documents with your records.</li>
                      <li>Please upload only your own insurance documents. Avoid uploading documents about other people without their permission.</li>
                      <li>To request a copy or deletion of your uploaded documents, contact info@premiumib.com or call 226-782-6000.</li>
                    </ul>
                  </section>
                ) : null}

                <section aria-labelledby="privacy-contact-heading">
                  <h2
                    id="privacy-contact-heading"
                    className="text-xl font-medium tracking-tight text-charcoal sm:text-2xl"
                  >
                    Contact Us
                  </h2>
                  <p className="mt-4">
                    If you have any questions about this Privacy Policy, You can
                    contact us:
                  </p>
                  <ul className="mt-3 list-disc pl-5">
                    <li>
                      By email:{" "}
                      <a
                        href="mailto:contact@premiumib.com"
                        className="font-medium text-gold-dark underline-offset-4 hover:underline"
                      >
                        contact@premiumib.com
                      </a>
                    </li>
                  </ul>
                  <p className="mt-6">
                    See also our{" "}
                    <Link
                      href="/compliance/"
                      className="font-medium text-gold-dark underline-offset-4 hover:underline"
                    >
                      Compliance
                    </Link>{" "}
                    page for broker compensation disclosure.
                  </p>
                </section>
              </div>
            </RevealOnScroll>
          </div>
        </section>
      </main>
    </>
  );
}
