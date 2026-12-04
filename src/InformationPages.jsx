import React from 'react';
import { supportEmail, supportEmailHref } from './contact';

export function PrivacyPage() {
 return <article id="privacy" className="section information-page">
  <p className="eyebrow">DEV STUDIOS / KEYSTONE HOMESCHOOL LLC</p>
  <h2>PRIVACY<br/><em>POLICY.</em></h2>
  <p className="policy-date">Effective date: December 4, 2026</p>
  <p className="lead">Your game progress belongs on your device.</p>
  <p>This policy explains how Keystone Homeschool LLC, operating its digital entertainment division as DEV Studios, handles information connected with the DEVPOOL: Sound of Combat website and the current Windows Nightfall demo. It does not describe unannounced features of future releases.</p>
  <section><h3>The website</h3>
   <p>You can browse this website without creating an account. We do not operate an account system, advertising trackers, analytics scripts, newsletter signup or checkout on this website. Character showcases and the gameplay preview are served as website media files. The site checks browser/device information locally to show the appropriate Windows download message; that check is not sent to a developer analytics service.</p>
   <p>Our hosting and delivery providers may process standard technical information, such as your IP address, requested page or file, browser information and request time, to deliver the site, protect it and diagnose technical problems.</p>
  </section>
  <section><h3>The Windows demo and local saves</h3>
   <p>The Nightfall demo is a local, single-player game and does not require a DEV Studios account. Game progress and preferences are stored on your Windows device. The demo does not ask you to submit your name, email address, payment details, precise location, contacts, camera or microphone data as part of gameplay.</p>
   <p>We do not operate a cloud-save, player-profile or gameplay-analytics backend for this demo. Local saves, configuration files and any diagnostic files created by the game or Windows can contain device details, file paths or other technical information. We receive files you choose to send us for support; do not send a complete log or save file without first checking it for private information.</p>
   <p>Local files remain until you remove them or another device-management process removes them. Uninstalling may leave saved progress behind. Contact support for help locating the demo files before deleting anything; the full game and demo use separate saved progress.</p>
  </section>
  <section><h3>Videos, downloads and Microsoft Store</h3>
   <p>YouTube embeds load when you choose to open an official film or play the official album playlist. YouTube may process viewing, device and network information and use cookies or similar technologies under its own policy. The player uses YouTube’s privacy-enhanced embed domain; this does not mean YouTube processes no data.</p>
   <p>Windows demo downloads open the official Microsoft Store listing. Microsoft handles that download and installation process under its own privacy policies. The Android test APK is delivered through GitHub Releases; GitHub may process standard download and network information under its privacy policy.</p>
   <p>If you acquire the demo through Microsoft Store, Microsoft handles Store account, acquisition, installation, licensing and platform diagnostics under its own privacy terms. This policy does not replace Microsoft’s policy. Assigned Xbox product identifiers do not by themselves mean this demo offers Xbox sign-in, achievements or cloud saves.</p>
   <ul className="information-links">
    <li><a href="https://policies.google.com/privacy" target="_blank" rel="noreferrer">Google and YouTube privacy policy</a></li>
    <li><a href="https://www.microsoft.com/privacy/privacystatement" target="_blank" rel="noreferrer">Microsoft privacy statement</a></li>
    <li><a href="https://render.com/privacy" target="_blank" rel="noreferrer">Render hosting privacy policy</a></li>
   </ul>
  </section>
  <section><h3>Support messages and information you send</h3>
   <p>If you email us, we receive your email address, message and attachments. We use this information to respond, investigate problems and maintain the correspondence needed to resolve your request. Our support mailbox uses Gmail, so Google also processes that correspondence as an email provider.</p>
   <p>We do not sell or rent support information or use it for targeted advertising. We may share the details needed with a service provider helping us resolve the issue, or when required to meet a legal obligation. Please avoid sending passwords, payment information, identity documents or other sensitive information.</p>
  </section>
  <section><h3>Retention, security and your choices</h3>
   <p>We keep support correspondence as reasonably needed to resolve requests, maintain relevant records and meet applicable obligations. Hosting, video, email, download and Store providers set their own retention periods. Service providers may process information outside your country.</p>
   <p>We use access controls for the accounts and correspondence we manage. No internet transmission or storage method can be guaranteed completely secure. You can choose not to open third-party players, remove local demo data, and ask us about information you have sent. Where applicable, you may request access, correction or deletion by contacting us; we may need to verify the request before acting.</p>
  </section>
  <section><h3>Children and policy updates</h3>
   <p>We do not knowingly solicit personal information from children through the website or demo. Parents or guardians can contact us about information a child may have sent. Game content suitability is described by the published age rating, not by this privacy policy.</p>
   <p>We will update this page and its effective date if the information practices described here change. Future online features or other releases may require additional disclosures.</p>
  </section>
  <section className="information-contact"><h3>Contact for privacy questions</h3>
   <p>Keystone Homeschool LLC / DEV Studios</p>
   <a className="text-link contact-email" href={supportEmailHref}>{supportEmail}</a>
   <p>Use the subject “DEVPOOL Privacy Request” and explain which information or product your request concerns.</p>
   <a className="button ghost" href="/support/">VISIT SUPPORT</a>
  </section>
 </article>;
}

export function SupportPage() {
 return <article id="support" className="section information-page support-page">
  <p className="eyebrow">DEV STUDIOS / PLAYER SUPPORT</p>
  <h2>LET’S GET YOU<br/><em>BACK IN THE FIGHT.</em></h2>
  <p className="lead">DEVPOOL: Sound of Combat support</p>
  <p>For installation problems, demo bugs, gameplay questions or privacy requests, contact DEV Studios, the digital entertainment division of Keystone Homeschool LLC.</p>
  <section className="information-contact"><h3>Email support</h3>
   <a className="text-link contact-email" href={supportEmailHref}>{supportEmail}</a>
   <p>Click the email address to open your email application, or copy it into your preferred email service. This website does not submit a contact form or automatically upload diagnostic files.</p>
  </section>
  <section><h3>Help us reproduce the problem</h3>
   <ul><li>Tell us whether you installed the website demo or the Microsoft Store version, and include the version number if available.</li><li>Describe the level or menu, what you expected, what happened and the steps that reproduce it.</li><li>Include your Windows version, CPU, RAM and graphics card when relevant, plus the exact error text.</li><li>A screenshot or short recording can help. Review attachments for private information before sending.</li></ul>
   <p>Do not send passwords, Store sign-in codes, payment details or identity documents. Send a log or saved-game file only if needed for the issue, and review it first for usernames, paths or other private information.</p>
  </section>
  <section><h3>Demo download and installation</h3>
   <p>Windows PCs use the official Microsoft Store listing. Android phones can download the early test APK from the demo page; performance and compatibility are still being checked. There is no iPhone or iPad version. When reporting an Android issue, include your phone model, Android version and test-build number.</p>
   <p>The Nightfall demo contains the opening film, first level, Knightmare and Sandman encounters, and ending film. Other campaign levels and Arcade modes are part of the full game. The demo has separate saved progress from the full game.</p>
   <a className="button primary" href="/demo/">DEMO DETAILS</a>
  </section>
  <section><h3>Privacy and account questions</h3>
   <p>For information about local saves, support messages, website media and external services, read our <a href="/privacy/">Privacy Policy</a>. For Microsoft account access, payments or Store account issues, use <a href="https://support.microsoft.com/" target="_blank" rel="noreferrer">Microsoft Support</a>; never send us your account credentials.</p>
  </section>
 </article>;
}
