(() => {
  const SIGNING_KEY = {
    kty: 'RSA',
    n: 'z4AEoDB0OOV8ofowIq0vwSkbb7C6sg7pLsZNZ9Ifkr-UayjqgvcfTE7jziPoCBkQXvB28hiBCTb4reP3vv5nbc1UIhCw-CTFbNlrIW0wkbF1UtaDJ-RFntf5LaY96Vrjw9iVkonedytSieGs7eclPC5htdSYJmYNHc7J7DDp4PBSdB5AGYBcIhlnlVUn1B6aLD46OdgegHru6ty11qgGnOG86u4aJoL4JQIOZTd6mWrVyAJclwcP8w0BfylIyFFl9bBfEhvoyPLugq96XvgCoX3w8L7BeB2lW4Kxcvx4SJp50eyzgdrG3Lzo7GtMsywBs7drNYjG9d1E8ixSQEsH1Q',
    e: 'AQAB',
    alg: 'RS256',
    ext: true,
    key_ops: ['verify']
  };
  const requiredFields = [
    'licenseId',
    'customer',
    'issued',
    'issuedAt',
    'expires',
    'issuedBy',
    'issuerRole',
    'issuedByOrganization',
    'signature'
  ];
  const result = document.querySelector('.verify-result');
  const heading = document.querySelector('#resultHeading');
  const message = document.querySelector('#resultMessage');
  const pill = document.querySelector('#statusPill');
  const details = document.querySelector('#licenseDetails');
  const licenseSeal = document.querySelector('#licenseSeal');
  const verificationLink = document.querySelector('#verificationLink');
  const copyLinkStatus = document.querySelector('#copyLinkStatus');
  const copyLinkButton = document.querySelector('#copyVerificationLink');

  const setState = (state, label, title, explanation) => {
    result.dataset.state = state;
    pill.textContent = label;
    heading.textContent = title;
    message.textContent = explanation;
  };

  const decodeBase64Url = (value) => {
    if (!/^[A-Za-z0-9_-]+$/.test(value)) throw new Error('Malformed QR record.');
    const base64 = value.replace(/-/g, '+').replace(/_/g, '/');
    const decoded = atob(base64 + '='.repeat((4 - base64.length % 4) % 4));
    return Uint8Array.from(decoded, (character) => character.charCodeAt(0));
  };

  const decodeBase64 = (value) => {
    if (typeof value !== 'string' || value.length > 1024 || !/^(?:[A-Za-z0-9+/]{4})*(?:[A-Za-z0-9+/]{2}==|[A-Za-z0-9+/]{3}=)?$/.test(value)) {
      throw new Error('Malformed signature.');
    }
    const decoded = atob(value);
    return Uint8Array.from(decoded, (character) => character.charCodeAt(0));
  };

  const validDate = (value, dateTime = false) => {
    const format = dateTime ? /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}Z$/ : /^\d{4}-\d{2}-\d{2}$/;
    if (typeof value !== 'string' || !format.test(value)) return false;
    const date = new Date(value);
    if (!Number.isFinite(date.getTime())) return false;
    return dateTime
      ? date.toISOString().replace('.000Z', 'Z') === value
      : date.toISOString().slice(0, 10) === value;
  };

  const signedPayload = (record) => [
    'version=1',
    `licenseId=${record.licenseId}`,
    `customer=${record.customer}`,
    `issued=${record.issued}`,
    `issuedAt=${record.issuedAt}`,
    `expires=${record.expires}`,
    `issuedBy=${record.issuedBy}`,
    `issuerRole=${record.issuerRole}`,
    `issuedByOrganization=${record.issuedByOrganization}`
  ].join('|');

  const renderVerifiedRecord = async (record) => {
    const expired = record.expires < new Date().toISOString().slice(0, 10);
    const serialDigest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(record.licenseId));
    const certificateSerial = `GE-CERT-${Array.from(new Uint8Array(serialDigest), (byte) => byte.toString(16).padStart(2, '0')).join('').slice(0, 12).toUpperCase()}`;
    const localIssueTime = new Intl.DateTimeFormat(undefined, {
      dateStyle: 'medium',
      timeStyle: 'long'
    }).format(new Date(record.issuedAt));
    const values = {
      customer: record.customer,
      certificateSerial,
      licenseId: record.licenseId,
      licenseStatus: expired ? 'Expired' : 'Within signed expiry date',
      issuedBy: record.issuedBy,
      issuerRole: record.issuerRole,
      issuedByOrganization: record.issuedByOrganization,
      issued: record.issued,
      issuedAt: record.issuedAt,
      issuedAtLocal: localIssueTime,
      expires: record.expires
    };
    Object.entries(values).forEach(([name, value]) => {
      const target = details.querySelector(`[data-value="${name}"]`);
      target.textContent = value;
    });
    verificationLink.value = location.href;
    licenseSeal.hidden = false;
    details.hidden = false;
    if (expired) {
      setState('expired', 'SIGNATURE VERIFIED · EXPIRED', 'Authentic record, license expired', 'The signed record is genuine, but its expiry date has passed. This page does not check for later renewal or revocation.');
    } else {
      setState('verified', 'SIGNATURE VERIFIED', 'Official signed license record', 'The signature is valid. The issuer and issue time shown below are authenticated by the Ghost Eye signing key.');
    }
  };

  const verify = async () => {
    if (!location.hash || location.hash.length < 2) {
      setState('error', 'NO QR DATA', 'No license record found', 'Open this page by scanning the QR code on a Ghost Eye license certificate, then choose the official website link.');
      return;
    }
    if (location.hash.length > 12000) {
      setState('invalid', 'RECORD TOO LARGE', 'License record could not be checked', 'The QR data is not in the expected format. Do not treat this certificate as verified.');
      return;
    }

    try {
      const record = JSON.parse(new TextDecoder('utf-8', { fatal: true }).decode(decodeBase64Url(location.hash.slice(1))));
      if (!record || record.v !== 1 || requiredFields.some((field) => typeof record[field] !== 'string' || !record[field].trim() || record[field].length > 512)) {
        throw new Error('Incomplete signed record.');
      }
      if (!validDate(record.issued) || !validDate(record.expires) || !validDate(record.issuedAt, true)) {
        throw new Error('Invalid signed dates.');
      }

      const publicKey = await crypto.subtle.importKey('jwk', SIGNING_KEY, {
        name: 'RSASSA-PKCS1-v1_5',
        hash: 'SHA-256'
      }, false, ['verify']);
      const valid = await crypto.subtle.verify(
        'RSASSA-PKCS1-v1_5',
        publicKey,
        decodeBase64(record.signature),
        new TextEncoder().encode(signedPayload(record))
      );
      if (!valid) {
        setState('invalid', 'SIGNATURE INVALID', 'License could not be authenticated', 'The signed details do not match the official signing key. Do not rely on this certificate; contact Ghost Eye through its official website.');
        return;
      }
      await renderVerifiedRecord(record);
    } catch (error) {
      console.warn('Ghost Eye license verification failed.', error);
      setState('invalid', 'NOT VERIFIED', 'License could not be authenticated', 'The QR data is incomplete, malformed, or could not be verified. Do not rely on this certificate.');
    }
  };

  verificationLink.addEventListener('focus', () => verificationLink.select());
  copyLinkButton.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(verificationLink.value);
      copyLinkStatus.textContent = 'Verification link copied.';
    } catch (error) {
      console.warn('Ghost Eye could not copy the verification link.', error);
      verificationLink.focus();
      verificationLink.select();
      copyLinkStatus.textContent = 'Copy is unavailable here. The link is selected so you can copy it manually.';
    }
  });

  verify();
})();