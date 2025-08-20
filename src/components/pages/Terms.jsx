import React from 'react';

const Terms = () => {
  return (
    <div className="container py-5">
      <h1 className="mb-4">Terms and Conditions</h1>
      <p className="text-muted">Last updated: {new Date().toLocaleDateString()}</p>
      <hr />
      <h5>1. Acceptance of Terms</h5>
      <p>
        By creating an account or logging in, you agree to these Terms and Conditions. If you do not agree,
        please do not use this application.
      </p>
      <h5>2. Use of the Service</h5>
      <p>
        You agree to use the service only for lawful purposes and in accordance with applicable laws and
        regulations.
      </p>
      <h5>3. Privacy</h5>
      <p>
        We value your privacy. Please review our privacy practices within this application. Your data may be
        used to provide and improve the service.
      </p>
      <h5>4. Accounts</h5>
      <p>
        You are responsible for maintaining the confidentiality of your account and password, and for
        restricting access to your device.
      </p>
      <h5>5. Changes</h5>
      <p>
        We may update these terms from time to time. Continued use of the service constitutes acceptance of the
        updated terms.
      </p>
    </div>
  );
};

export default Terms;


