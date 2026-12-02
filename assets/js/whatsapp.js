/**
 * Centralized WhatsApp Configuration & Inquiry Helpers
 * Single source of truth for Shalom Digital Solutions WhatsApp integration.
 */

export const WHATSAPP_NUMBER = "919177299362";
export const WHATSAPP_DISPLAY = "+91 9177299362";

export const GENERAL_INQUIRY_MESSAGE =
  "Hello Shalom Digital Solutions! I visited your website and would like to know more about your services. Please contact me.";

export function getGeneralWhatsAppUrl(customMessage = GENERAL_INQUIRY_MESSAGE) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(customMessage)}`;
}

export function formatProjectInquiryMessage(formData) {
  const companyLine = formData.company ? formData.company : "Not specified";
  const budgetLine = formData.budget ? formData.budget : "Prefer to discuss";
  const timelineLine = formData.timeline ? formData.timeline : "Flexible";

  return `
Hello Shalom Digital Solutions!

I am interested in your digital services.

*My Project Details:*

Name: ${formData.name}
Phone: ${formData.phone}
Email: ${formData.email}
Company: ${companyLine}

Service Required: ${formData.service}
Project Budget: ${budgetLine}
Expected Timeline: ${timelineLine}

Project Description:
${formData.description}

I would like to discuss my project and get a quotation.

Thank you!
`;
}

export function buildProjectInquiryUrl(formData) {
  const message = formatProjectInquiryMessage(formData);
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export function sendProjectInquiry(formData) {
  const whatsappURL = buildProjectInquiryUrl(formData);
  window.open(whatsappURL, "_blank", "noopener,noreferrer");
  return whatsappURL;
}
