import { motion } from "motion/react";

export default function Terms() {
  return (
    <main className="pt-32 pb-24">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-8">Terms and Conditions</h1>
          <p className="text-slate-600 mb-12 italic">
            The following section lists our Terms and Conditions. As this affects your legal rights, please ensure that you familiarise yourself with this page, as well as the Privacy Policy.
          </p>
          
          <div className="prose prose-slate max-w-none space-y-12 text-slate-600 leading-relaxed">
            <section>
              <h2 className="text-2xl font-bold text-slate-900 mb-4">1. Introduction</h2>
              <p>
                Please peruse these Agreements carefully as they encompass important information about Crawfort Service provided to you, the Terms, future changes to these Agreements, Privacy Information, waiver, limitation of liability, Governing Law etc.
              </p>
              <p className="mt-4">
                In order to use Crawfort Service, you need to be (1) 18 or older, (2) have the power and capability to enter into a legally binding contract with us and not barred from doing so under any applicable laws and (3) be a resident or legally employed in Singapore.
              </p>
              <p className="mt-4">
                By clicking “Apply Now” or otherwise applying/engaging Crawfort Pte. Ltd. (“Crawfort”, the “Company”, “we”, “us”, “our”) financial service (“Crawfort Service” or “Service” or “Loan”), including via software application or website, you are entering into a binding contract with Crawfort Pte Ltd (UEN No. 201406595W). Crawfort Service shall also include our Customer Support and Contact Centre.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-slate-900 mb-4">2. Changes to the Agreements</h2>
              <p>
                We reserve the right to modify or amend these Agreements at any time. Occasionally, we may, at our discretion, make changes to the Agreements. When material changes is made to the Agreements, we will provide you with a notice by (1) notifying you via our software application (2) sending you an email or (3) sending you a text message, at our discretion. We endeavour to notify you at least 14 days in advance or otherwise, as soon as practicable.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-slate-900 mb-4">3. Intellectual Property and Copyright</h2>
              <p>
                All Crawfort trademarks, services marks, trade names, logos, domain names, and any other features of Crawfort (“Crawfort Brand Features”) may not be used in connection with any product or service without the prior written consent of Crawfort.
              </p>
              <p className="mt-4">
                You shall also not reverse-engineering or modifying the system designs of Crawfort Service.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-slate-900 mb-4">4. Third Party Applications</h2>
              <p>
                Crawfort Service is integrated with third party application, websites and services (“Third Party Application”) to enable us to provide you with our Service. You understand and agree that Crawfort does not endorse and is not responsible or liable for the behaviour, features, or content of any Third Party Application.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-slate-900 mb-4">5. Our Rights</h2>
              <p>
                Crawfort reserves the right to remove or disable access to any user/applicant for any or no reason, including but not limited to any violation, in Crawfort’s sole discretion, of these Agreements or any applicable law.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-slate-900 mb-4">6. User Guidelines</h2>
              <p>To ensure you experience the best user experience, you must strictly observe:</p>
              <ul className="list-disc pl-6 mt-4 space-y-2">
                <li>you MUST NOT provide or share your Crawfort login and account details or Myinfo/Singpass with a third party;</li>
                <li>you shall not use any automated means to collect information from Crawfort system;</li>
                <li>you shall not impersonate another user, person, or entity;</li>
                <li>you shall be solely responsible to ensure your Crawfort account login details are kept confidential and secure;</li>
                <li>you shall not interfere with or in any way disrupts the Crawfort Service.</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-slate-900 mb-4">7. Service Limitations and Modifications</h2>
              <p>
                Crawfort will make reasonable efforts to keep Crawfort Service operational. However, certain technical difficulties or maintenance may, from time to time, result in temporary interruptions.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-slate-900 mb-4">8. Customer Support</h2>
              <p>
                For customer support or any queries related to our Crawfort Service, kindly submit a ticket via our Contact Us section or call us at <span className="text-primary font-semibold">+65 6777 8080</span>.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-slate-900 mb-4">9. Term and Termination</h2>
              <p>
                This Agreement will continue to apply until it has been terminated by you or Crawfort. If you wish to terminate this Agreement, you may do so by contacting us at <span className="text-primary font-semibold">dpo@capc.com.sg</span>.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-slate-900 mb-4">10. Warranty and Disclaimer</h2>
              <p>
                Crawfort service is provided “as available”, without express or implied warranty or condition of any kind. You use our service at your own risk and at your own accord.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-slate-900 mb-4">11. Limitation</h2>
              <p>
                To the fullest extend permitted by law, in no event will Crawfort be liable for any indirect, special, incidental, punitive, exemplary, or consequential damages.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-slate-900 mb-4">12. Entire Agreement</h2>
              <p>
                These Agreements constitutes all the terms and conditions agreed upon between you and Crawfort and supercede any prior agreements.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-slate-900 mb-4">13. Severability and Waiver</h2>
              <p>
                Should any provision of the Agreements be held invalid or unenforceable, such invalidity shall not affect the remaining provisions of the Agreements.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-slate-900 mb-4">17. Governing Law and Jurisdiction</h2>
              <p>
                These Agreements and all matters arising herein shall be governed by and construed in accordance with the law of the Republic of Singapore.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-slate-900 mb-4">18. Contact Us</h2>
              <p>
                If you have any questions concerning Crawfort Service or the Agreements, please contact us at <span className="text-primary font-semibold">dpo@capc.com.sg</span>.
              </p>
            </section>
          </div>
        </motion.div>
      </div>
    </main>
  );
}
