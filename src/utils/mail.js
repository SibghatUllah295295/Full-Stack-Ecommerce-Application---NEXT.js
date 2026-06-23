import nodemailer from 'nodemailer';
import fs from 'fs';
import path from 'path';

async function sendMail(to, fullName, type, code) {
  let file;
  let subject;

  // for resetpassword

  if (type === "passwordReset") {

    const templatePath = path.join(process.cwd(), "src/assets/templates/resetpassword.html");

    file = fs.readFileSync(templatePath, { encoding: "utf-8" });
    file = file.replace("$code", code);
    file = file.replace("$name", fullName);

    subject = "Reset Oslo Trading Furniture Password";
  }
  // email verification welcome . when user register first time
  else if (type === "otp-verification") {
    const templatePath = path.join(process.cwd(), "src/assets/templates/welcome.html");
    file = fs.readFileSync(templatePath, { encoding: "utf-8" });
    file = file.replace("$name", fullName);
    file = file.replace("$code", code);

    subject = "Registration on Oslo furniture!";
  }
  // when admin adds new user
  else if (type === "addNewUser") {

    const templatePath = path.join(process.cwd(), "src/assets/templates/addUser.html");

    file = fs.readFileSync(templatePath, { encoding: "utf-8" });

    file = file.replace("$email", to);
    file = file.replace(
      "$link",
      `${process.env.FRONT_END_BASE_URL}/opt-verification?token=${code}&email=${to}`
    );
    subject = "Account Confirmation";
  }
  // company welcome
  else if (type === "welcomeEmail") {

    const templatePath = path.join(process.cwd(), "src/assets/templates/companyWelcome.html");
    file = fs.readFileSync(templatePath, { encoding: "utf-8" });
    file = file.replace("$name", fullName);
    subject = "Welcome to Oslo Furniture Trading!";
  }

  return send(to, file, subject);
}

async function send(to, html, subject) {
  try {
    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: 'sibghatullah295295@gmail.com',
        pass: 'fvaiaquyuslcoafa'
      }
    })

    await transporter.sendMail({
      from: "Oslo Furniture Trading" + "sibghatullah295295@gmail.com",
      to: to,
      subject: subject,
      html: html,
    });
  } catch (error) {
    console.log("__");
  }
}

export default sendMail;