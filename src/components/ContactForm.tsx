import Script from "next/script";

export default function ContactForm() {
  return (
    <div className="w-full" style={{ minHeight: "652px" }}>
      <iframe
        src="https://api.webl4b.com/widget/form/CEOSHsTDdQ2lOjpNOhqy"
        style={{ width: "100%", height: "652px", border: "none", borderRadius: "3px" }}
        id="inline-CEOSHsTDdQ2lOjpNOhqy"
        data-layout="{'id':'INLINE'}"
        data-trigger-type="alwaysShow"
        data-trigger-value=""
        data-activation-type="alwaysActivated"
        data-activation-value=""
        data-deactivation-type="neverDeactivate"
        data-deactivation-value=""
        data-form-name="Shmix contact from"
        data-height="652"
        data-layout-iframe-id="inline-CEOSHsTDdQ2lOjpNOhqy"
        data-form-id="CEOSHsTDdQ2lOjpNOhqy"
        title="Shmix contact from"
      />
      <Script
        src="https://api.webl4b.com/js/form_embed.js"
        strategy="afterInteractive"
      />
    </div>
  );
}
