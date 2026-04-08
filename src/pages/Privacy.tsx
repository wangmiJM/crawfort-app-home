import { motion } from "motion/react";

export default function Privacy() {
  return (
    <main className="pt-32 pb-24">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-8">Privacy Policy</h1>
          <p className="text-slate-600 mb-12 italic">
            The following section lists our Privacy Policy. As this affects your legal rights, please ensure that you familiarise yourself with this page, as well as the Terms and Conditions.
          </p>
          
          <div className="prose prose-slate max-w-none space-y-12 text-slate-600 leading-relaxed">
            <section>
              <h2 className="text-2xl font-bold text-slate-900 mb-4">1. Introduction</h2>
              <p>
                Crawfort Pte Ltd (the “Company”) takes our responsibilities under Singapore’s Personal Data Protection Act 2012 (the “PDPA”) seriously. We recognise the importance of the personal data our customers, employees and third parties have personally entrusted to us and believe that it is our responsibility to properly manage and protect their personal data. Kindly read the latest Personal Data Protection Policy (“Privacy Policy” or “this policy”) and our Terms and Conditions, both of which are available on our website at www.crawfort.com carefully.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-slate-900 mb-4">2. Purpose</h2>
              <p>
                This policy governs the collection, use and disclosure of personal data from employees, customers and third party to us and explains how we collect and handle personal data of individuals and comply with the requirements of the Personal Data Protection Act 2012 of Singapore and its regulation(s) (“PDPA”). In this policy, “personal data” shall have the meaning ascribed to it in the PDPA.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-slate-900 mb-4">3. Responsible</h2>
              <p>
                The Company’s appointed Data Protection Officer (DPO) will update this Data Protection Policy from time to time to ensure that this Data Protection Policy is consistent with future developments, market trends and/or any changes in technology, legal or regulatory requirements.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-slate-900 mb-4">4. Scope</h2>
              <p>
                This policy covers all the activities of Crawfort Pte Ltd related to Personal Data received from employees, customers and third party.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-slate-900 mb-4">5. Consent</h2>
              <p>
                We will collect, use or disclose personal data for employment and reasonable business purposes only if there is consent or deemed consent from the individual and information on such purposes have been notified. We may also collect, use or disclose personal data if it is required or authorised under applicable laws.
              </p>
              <p className="mt-4">
                Such consents are obtained from our customers via application form, signing of loan contracts or by customer’s declaration that they have read and consent to our Terms and Conditions to collect, use, retain, dispose, handle, transfer, process and/or disclose your personal data, in accordance with this privacy.
              </p>
              <p className="mt-4">
                Employee – by signing consent form
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-slate-900 mb-4">6. Collection of Personal Data</h2>
              
              <div className="space-y-6">
                <div>
                  <h3 className="text-xl font-bold text-slate-900 mb-3">6.1 Personal Data Collected from Customers</h3>
                  <h4 className="font-bold text-slate-800 mb-2">6.1.1 Purpose and Scope</h4>
                  <p>
                    This policy together with our terms and conditions are designed to inform our customers and assist them in understanding how we collect, use, retain, dispose, transfer, disclose and/or process their personal data.
                  </p>
                  <p className="mt-4">
                    We only collect personal data from our customers to enable us to understand our customer’s financial needs and assess their loan application as required by law. Such personal data is provided to us in the application forms filled by our customers both online or in person, face to face interviews, email messages and telephone conversations. We will not use or disclose information collected from our customers other than the purpose made known herein or as may be necessary to comply with the applicable laws.
                  </p>
                  <p className="mt-4 font-bold">We use personal data of customer for the following purposes:</p>
                  <ul className="list-disc pl-6 mt-2 space-y-1">
                    <li>For submission to Moneylenders Credit Bureau (MLCB) for the purpose of producing a credit report.</li>
                    <li>For submission to the Registry of Moneylenders.</li>
                    <li>To conduct online searches via web portals such as “DP Information Network Pte Ltd, DP SME credit Bureau, Credit Bureau (Singapore) Pte Ltd and Credit Association of Singapore” (if necessary).</li>
                    <li>Understanding our customer’s financial needs and to assist us in customising and delivering loan packages that are of interest to our customers.</li>
                    <li>Assessing our customer’s loan Application and to such extend necessary to comply with the laws of Singapore.</li>
                    <li>To enable us to carry out our operation, legal obligations and to customise loan plans for our customers.</li>
                    <li>We may be required to disclose them for the purposes of recovery of loans which are overdue to our customer’s “Next-of-kin”, their employer, company or office colleagues or any other third party’s information which they have voluntarily provided us with for the aforesaid purpose.</li>
                    <li>For debt recovery purposes, i.e. to engage any law firms, third party debt collection agencies or approved debt collector.</li>
                    <li>We may be required to disclose them for auditing and accounting purposes to a third party accountant or auditor.</li>
                    <li>Disclosures may also be made to other Licensed Moneylenders.</li>
                  </ul>
                </div>

                <div>
                  <h4 className="font-bold text-slate-800 mb-2">6.1.2 Type of Personal Data Collected</h4>
                  <ul className="grid grid-cols-1 md:grid-cols-2 gap-2 list-disc pl-6">
                    <li>Full Name</li>
                    <li>Personal Identification Number (IC No., FIN No., or Passport No.)</li>
                    <li>Nationality</li>
                    <li>Date of Birth</li>
                    <li>Sex</li>
                    <li>Ethnicity</li>
                    <li>Address</li>
                    <li>Contact No.</li>
                    <li>Marriage Status</li>
                    <li>Email Address</li>
                    <li>Income</li>
                    <li>Employment information</li>
                    <li>Photograph</li>
                    <li>Next-of-Kin contact details</li>
                  </ul>
                </div>

                <div>
                  <h3 className="text-xl font-bold text-slate-900 mb-3">6.2 Personal Data collected from Employees</h3>
                  <h4 className="font-bold text-slate-800 mb-2">6.2.1 Purpose and Scope</h4>
                  <p>
                    We collect personal data from our employees to enable us to understand, plan, manage, evaluate their employment suitability and performance and to terminate their service.
                  </p>
                  <p className="mt-4 font-bold">Such use includes:</p>
                  <ul className="list-disc pl-6 mt-2 space-y-1">
                    <li>For evaluation of work performance</li>
                    <li>For CPF purposes</li>
                    <li>To apply Work Permit/S Pass/ E Pass</li>
                    <li>To manage certain staff schemes like training or educational subsidies</li>
                    <li>For the purpose of employment such as drafting employment letter</li>
                    <li>To purchase work related insurances</li>
                    <li>Staff directory</li>
                  </ul>
                </div>

                <div>
                  <h4 className="font-bold text-slate-800 mb-2">6.2.2 Type of Personal Data Collected</h4>
                  <ul className="grid grid-cols-1 md:grid-cols-2 gap-2 list-disc pl-6">
                    <li>Full Name</li>
                    <li>IC No./ FIN No. / Passport No.</li>
                    <li>Nationality</li>
                    <li>Sex / Marital status</li>
                    <li>Date of Birth</li>
                    <li>Home Address</li>
                    <li>Contact No. / Email Address</li>
                    <li>Work experience / Curriculum Vitae</li>
                    <li>Designation / Bank Account</li>
                    <li>Photograph / CPF</li>
                  </ul>
                </div>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-slate-900 mb-4">7. Disclosure of Personal Data</h2>
              <div className="space-y-6">
                <div>
                  <h3 className="text-xl font-bold text-slate-900 mb-3">7.1 Personal Data of Customer</h3>
                  <p>
                    We do not disclose personal data of customer to third parties except when required by law, when we have the individual’s consent or deemed consent or in cases where we have engaged third parties to assist with debt recovery or certain aspect of the company’s activity such as accounting and auditing functions.
                  </p>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-slate-900 mb-3">7.2 Personal Data of Employee</h3>
                  <p>
                    We do not disclose personal data of employees to third parties except when required by law or when we have engaged third parties to assist with Training or certain aspect of the company’s activity such as accounting, HR and auditing functions.
                  </p>
                </div>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-slate-900 mb-4">8. Access to and Correction of Personal Data</h2>
              <p>
                Upon request, we will process our customer’s/ third party’s/ employee’s request and provide them with access to their personal data or other appropriate information on their personal data in accordance with the requirements of the PDPA.
              </p>
              <p className="mt-4">
                Alternatively, our customers/third party may contact us via email at <span className="text-primary font-semibold">dpo@capc.com.sg</span> and employees may write in to <span className="text-primary font-semibold">hrsg@crawfort.com</span>
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-slate-900 mb-4">9. Withdrawal of Consent</h2>
              <p>
                Request for withdrawal of any consent given or deemed to have been given will be processed within 5 working days. We will inform the individual of the likely consequences of withdrawing their consent.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-slate-900 mb-4">10. Accuracy of Personal Data</h2>
              <p>
                We ensure that personal data collected by us is accurate, genuine and up-to-date by verifying the data against the original relevant document or via verified sources such as Singpass or Myinfo.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-slate-900 mb-4">11. Security and Protection of Personal Data</h2>
              <p>
                We have implemented generally accepted standards of technology and operational security to protect the personal data in our possession or under our control and to prevent unauthorised access, collection, use, disclosure, copying, modification, disposal, retention or similar risks.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-slate-900 mb-4">12. Retention of Personal Data</h2>
              <p>
                The minimum retention period of information relating to the loan, which includes our customer’s personal data by law is 5 years after the termination of the loan.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-slate-900 mb-4">13. Transfer of Personal Data outside of Singapore</h2>
              <p>
                We do not transfer data overseas. However, we will ensure that should there be any transfers of personal data to a territory outside of Singapore will be in accordance with the PDPA.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-slate-900 mb-4">14. Privacy on Our Websites</h2>
              <p>
                This Policy also applies to any personal data we collect via our websites. Cookies may be used on some pages of our websites to assist us in providing a more customised website experience.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-slate-900 mb-4">15. Notification</h2>
              <p>
                We endeavour to notify our customers and third party of any changes to this policy 14 days in advance after which the changes will be made effective and published on our website.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-slate-900 mb-4">16. Data Protection Officer</h2>
              <p>
                If an individual has concerns or further queries about how we are handling his/her personal data, they may contact our Data Protection Officer at <span className="text-primary font-semibold">dpo@capc.com.sg</span>.
              </p>
            </section>
          </div>
        </motion.div>
      </div>
    </main>
  );
}
