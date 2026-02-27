const nodemailer = require('nodemailer');
const jwtServices = require('./jwt.service');

async function send_verification_email(email) {
    const jwtForVerification = jwtServices.createJwtForAccountVerification(email);
    const verificationLink = `${process.env.APP_BASE_URL}/verify?token=${jwtForVerification}`;
    const mailTitle = "Please Confirm Your Email";
    // const mailDescription = `Verify your email by clicking following link and start using our services: ${verificationLink}`;
    const mailDescription = `Dear User,<br/><br/>

Thank you for registering with our Headai platform. We are excited to have you as a new member of our community.<br/><br/>

To complete your registration and gain access to Headai platform, we require that you confirm your email address by clicking on the confirmation link provided below:<br/><br/>

${verificationLink}<br/><br/>

Once you have confirmed your email, you will access the platform and also receive a token via email. <br/><br/>

If you have any questions or concerns, please do not hesitate to contact our customer support team at info@headai.com<br/><br/><br/>


Thank you!<br/>
Headai Team

    `;
    return send_email(mailTitle, mailDescription, email);
}

function send_token_by_email(email, token){
    const mailTitle = "Thank You for Confirming Your Email";
    // const mailDescription = `Dear user, a token has been generated automatically with your free Headai account: ${token}`;
    const mailDescription = `Dear User,<br/><br/>

Thank you for confirming your email and becoming a member of our Headai platform. We are thrilled to have you join our community!<br/><br/>
Your token: ${token}<br/><br/>
The token is valid for 14 days.<br/><br/>
Please upgrade your plan to gain access to additional datasets and possibility to integrate Headai AI services to your product and services or contact Headai sales team at info@headai.com  We are happy to assist you in finding the best plan that suits your needs.<br/><br/>
Once again, thank you for choosing our platform. If you have any questions or concerns, please feel free to contact Headai customer support team at info@headai.com<br/><br/><br/>


Thank you!<br/>
Headai Team
    `;
    send_email(mailTitle, mailDescription, email);
}

async function send_email(title, description, email) {
    var succesful = false;

    const transporter = nodemailer.createTransport({
        service: 'gmail',
            auth: {
                user: process.env.MAIL_USERNAME,
                pass: process.env.MAIL_PASSWORD,
            },
        }
    );

    transporter.verify().then(console.log).catch(console.error);

    await transporter.sendMail({
        from: '"Headai" <no-reply@headai.com>', // sender address
        to: email, // list of receivers
        subject: title, // Subject line
        text: description, // plain text body
        html: description, // html body
    }).then(info => {
        succesful = true; // Required for Validation
        //console.log({info});
    }).catch(console.error);

    return succesful;
}

module.exports = {
    send_verification_email,
    send_token_by_email,
    send_email,
}