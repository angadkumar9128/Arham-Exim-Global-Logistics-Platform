import emailjs from "@emailjs/browser";

const SERVICE_ID = "service_teyxvvi";
const ADMIN_TEMPLATE_ID = "template_zag9r0s";
const USER_TEMPLATE_ID = "template_201sk62";
const PUBLIC_KEY = "iaAzUu971n2qnVVAN";

export const sendContactEmails = async (formData: any) => {
  try {
    const timestamp = new Date().toLocaleString();

    // Admin Notification
    await emailjs.send(
      SERVICE_ID,
      ADMIN_TEMPLATE_ID,
      {
        name: formData.name,
        email: formData.email,
        company: formData.company,
        phone: formData.phone,
        serviceType: formData.serviceType,
        origin: formData.origin,
        destination: formData.destination,
        message: formData.message,
        time: timestamp,
        to_email: "kumarangad91289@gmail.com, kumarangad9854@gmail.com"
      },
      PUBLIC_KEY
    );

    // User Confirmation
    await emailjs.send(
      SERVICE_ID,
      USER_TEMPLATE_ID,
      {
        name: formData.name,
        email: formData.email,
        message: formData.message
      },
      PUBLIC_KEY
    );

  } catch (error) {
    console.error("EmailJS Error:", error);
  }
};