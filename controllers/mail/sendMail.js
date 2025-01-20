const nodemailer = require("nodemailer");
const util = require('util');
const { emailTemplate } = require("../mail/newUser");

let objMailer={
  host: "smtp.gmail.com",
  // 'correo.nl.gob.mx',
  port: 465,
  // 587,
  secure: true,
  //false,
  auth: {
    // user: "sistemas.tv",
    // pass: "$ist3m@$tv*",
    user: process.env.SIEDNL_B_APP_EMAIL_USER,
    pass: process.env.SIEDNL_B_APP_EMAIL_PASSWORD, 
  },
  tls: {
    rejectUnauthorized: false,
  },
}
const transporter = nodemailer.createTransport(objMailer);

const sendMailPromise = util.promisify(transporter.sendMail).bind(transporter);

const sendEmail = async (mailData) => {
  const { to, subject, nombre, usuario, contrasena, userid, mensaje } = mailData;
 console.log('objMailer',mailData);
  const mailOptions = {
    from: process.env.SIEDNL_B_APP_EMAIL_USER,
    // "sistemas.tesoreria.virtual@nuevoleon.gob.mx",
    to: to,
    subject: subject,
    text: "Plaintext version of the message",
    html: emailTemplate(mensaje, nombre, usuario, contrasena, userid),
    attachments:[
      {
        filename:'Palacio.png',
        path:'controllers/mail/Images/Palacio.png',
        cid:'Palacio'
      }
    ]
    // html: emailTemplate(mensaje, nombre, usuario, contrasena, userid),
    // attachments:[
    //   {
    //     filename:'Palacio.png',
    //     path:'controllers/mail/Images/Palacio.png',
    //     cid:'Palacio'
    //   }
    // ]
  };

  try {
    const info = await sendMailPromise(mailOptions);
    // escribirRegistro(`Correo: ${to}, Asunto:${subject}, Status: Exito`);
    return "Correo enviado con éxito:", info.response;
  } catch (error) {
    // escribirRegistro(`Correo: ${to}, Asunto:${subject}, Status: Error`);
    throw "Error al enviar el correo:", error;
  }
};


module.exports = {
  sendEmail: sendEmail,
};

