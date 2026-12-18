using Microsoft.AspNetCore.Identity.UI.Services;
using System.Net;
using System.Net.Mail;

namespace TaskFlow.Server.EmailServices
{
    public class EmailSender : IEmailSender
    {
        private readonly int _port;
        private readonly string _host;
        private readonly bool _enableSSL;
        private readonly string _username;
        private readonly string _password;

        public EmailSender(
            string host,
            int port,
            bool enableSSL,
            string username,
            string password)
        {
            _host = host;
            _port = port;
            _enableSSL = enableSSL;
            _username = username;
            _password = password;
        }

        public async Task SendEmailAsync(
            string email,
            string subject,
            string htmlMessage)
        {
            using var client = new SmtpClient(_host, _port)
            {
                Credentials = new NetworkCredential(
                    _username,
                    _password
                ),
                EnableSsl = _enableSSL
            };

            using var mailMessage = new MailMessage(
                _username,
                email,
                subject,
                htmlMessage)
            {
                IsBodyHtml = true
            };

            await client.SendMailAsync(mailMessage);
        }
    }
}