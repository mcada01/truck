import { Injectable } from '@nestjs/common';
import { SendMailDto } from '../dto/send-mail.dto';
import { MailerService } from '@nestjs-modules/mailer';
import * as dotenv from 'dotenv';
import * as nodemailer from 'nodemailer';

dotenv.config();

@Injectable()
export class MailService {
  constructor(private readonly mailerService: MailerService) {}

  async sendMail(sendMailDto: SendMailDto): Promise<any> {
    return await this.mailerService.sendMail({
      to: sendMailDto.to,
      subject: sendMailDto.subject,
      html: sendMailDto.html,
      template: sendMailDto.template,
      context: sendMailDto.context,
    });
  }

  async sendMailTests(sendMailDto: SendMailDto): Promise<any> {
    const transporter = nodemailer.createTransport({
      host: process.env.MAIL_HOST,
      port: Number(process.env.MAIL_PORT),
      secure: false,
      auth: {
        user: process.env.MAIL_USERNAME,
        pass: process.env.MAIL_PASSWORD,
      },
    });

    try {
      const info = await transporter.sendMail({
        from: process.env.MAIL_FROM,
        to: sendMailDto.to,
        subject: sendMailDto.subject,
        html: sendMailDto.context.content,
        template: sendMailDto.template,
        context: sendMailDto.context,
      });

      console.log('✅ Correo enviado con éxito:', info.messageId);
      return { success: true, messageId: info.messageId };
    } catch (error) {
      console.error('❌ Error al enviar el correo:', error);
      throw new Error('No se pudo enviar el correo');
    }
  }
}
