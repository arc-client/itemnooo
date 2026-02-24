"use client";

import { Card } from "@/components/Card";
import { motion } from "motion/react";

export default function PrivacyPage() {
  return (
    <div className="container mx-auto px-6 pt-32 pb-24 max-w-4xl">
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="mb-16"
      >
        <h1 className="font-display text-6xl md:text-8xl font-black text-white mb-6 tracking-tighter uppercase leading-none">
          Privacy.
        </h1>
        <p className="text-gray-500 font-bold uppercase tracking-widest text-xs">Last updated: October 24, 2023</p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
      >
        <Card className="prose prose-invert max-w-none prose-headings:font-display prose-headings:font-black prose-headings:uppercase prose-headings:tracking-tighter prose-headings:text-white prose-p:text-gray-400 prose-p:font-light prose-p:leading-relaxed prose-a:text-white prose-a:font-bold prose-a:underline hover:prose-a:text-gray-300 prose-strong:text-white prose-li:text-gray-400 prose-li:font-light">
          <h2>Our Promise</h2>
          <p>
            At Yashin, we believe your data is yours. We built this launcher because we were tired of bloated software tracking every click. Our business model is not based on selling your personal information.
          </p>

          <h2>What We Don&apos;t Do</h2>
          <ul>
            <li>We <strong>do not</strong> track your gameplay habits or playtime.</li>
            <li>We <strong>do not</strong> sell, rent, or share your personal data with third parties.</li>
            <li>We <strong>do not</strong> include third-party advertising or tracking scripts in the launcher.</li>
          </ul>

          <h2>What We Collect</h2>
          <p>
            Yashin is designed to operate with minimal data collection. We only collect what is absolutely necessary for the launcher to function:
          </p>
          <ul>
            <li><strong>Authentication Tokens:</strong> When you log in with your Microsoft account, we store the authentication tokens locally on your device. These are never sent to our servers.</li>
            <li><strong>Crash Reports (Optional):</strong> If the launcher crashes, you may be prompted to send an anonymous crash report. This contains technical details about the error and your system environment, but no personally identifiable information. You must explicitly opt-in to send this.</li>
            <li><strong>Basic Analytics (Optional):</strong> We collect anonymous, aggregated usage statistics (e.g., OS version, launcher version) to help us improve the software. You can opt-out of this in the settings.</li>
          </ul>

          <h2>Data Storage & Security</h2>
          <p>
            All sensitive data, including your Microsoft authentication tokens and saved passwords (if any), are encrypted and stored locally on your machine. We do not maintain a central database of user accounts or credentials.
          </p>

          <h2>Third-Party Services</h2>
          <p>
            Yashin interacts with several third-party services to provide its functionality:
          </p>
          <ul>
            <li><strong>Microsoft/Mojang APIs:</strong> Used for authentication and downloading official game files.</li>
            <li><strong>Modrinth / CurseForge APIs:</strong> Used for browsing and downloading mods and modpacks.</li>
          </ul>
          <p>
            When interacting with these services, their respective privacy policies apply.
          </p>

          <h2>Your Rights</h2>
          <p>
            Since we do not store your personal data on our servers, there is no account to delete with us. To remove all data associated with Yashin, simply uninstall the application and delete its application data folder on your local machine.
          </p>

          <h2>Contact</h2>
          <p>
            If you have any questions about this Privacy Policy, please contact us at <a href="mailto:privacy@yashin.example.com">privacy@yashin.example.com</a> or open an issue on our GitHub repository.
          </p>
        </Card>
      </motion.div>
    </div>
  );
}
