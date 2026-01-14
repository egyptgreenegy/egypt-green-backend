import { createTransport as _createTransport } from 'nodemailer';
import { renderFile } from "pug";
import { htmlToText } from "html-to-text";
import { dirname } from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

export default  class Email {
    constructor(user ,otp ){
        this.to = user.email;
        this.name = user.name;
        this.from = `Hyper Extra <${process.env.EMAIL_USER}>`;
        this.otp = otp;
    }
    createTransport(){
        return _createTransport({
            service: 'gmail',
            auth: {
                user: process.env.EMAIL_USER,
                pass: process.env.EMAIL_PASS
            },
            tls: {
                rejectUnauthorized: false
            }
        });
    }
    async send(tmeplate , subject  ){
        const html = renderFile(`${__dirname}/../views/${tmeplate}.pug`, {
            name: this.name,
            subject,
            otp:this.otp
        });
        const mailOptions = {
            from: this.from,
            to: this.to,
            subject,
            html,
            text: htmlToText(html),
        };
        return await this.createTransport().sendMail(mailOptions);
    }

    async sendWelcome() {
        await this.send('welcome', 'Welcome to Hyper Extra!');
    }
    async sendResetPassword() {
        await this.send('resetcode', 'Reset Password');
    }
} 