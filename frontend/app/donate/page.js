'use client';
import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { useLanguage } from '../../components/LanguageContext';
import SectionDivider from '../../components/SectionDivider';
import { 
  LotusIcon, 
  HeartHandshakeIcon, 
  BankIcon, 
  QrCodeIcon, 
  CheckIcon, 
  PhoneIcon, 
  WhatsAppIcon 
} from '../../components/Icons';

export default function DonatePage() {
  const { lang, t } = useLanguage();
  const [donationData, setDonationData] = useState(null);
  const [copiedField, setCopiedField] = useState(null);

  useEffect(() => {
    fetch('/api/donation')
      .then(res => res.json())
      .then(data => {
        if (data.success) setDonationData(data.data);
      })
      .catch(err => console.error(err));
  }, []);

  const copyToClipboard = (text, fieldName) => {
    navigator.clipboard.writeText(text);
    setCopiedField(fieldName);
    setTimeout(() => setCopiedField(null), 3000);
  };

  const accountName = donationData?.account_name || 'श्री मानस पीठ मानव सेवा चैरिटेबल ट्रस्ट';
  const bankName = donationData?.bank_name || 'State Bank of India (SBI)';
  const accountNumber = donationData?.account_number || '394857201948';
  const ifscCode = donationData?.ifsc_code || 'SBIN0001234';
  const branchName = donationData?.branch_name || 'खजुरीताल, जिला मैहर (म.प्र.)';
  const upiId = donationData?.upi_id || '9584303150';

  return (
    <div style={{ paddingBottom: '80px' }}>
      {/* Header */}
      <div style={{
        background: 'linear-gradient(135deg, var(--maroon) 0%, var(--maroon-dark) 100%)',
        color: 'var(--cream)',
        padding: '50px 0',
        borderBottom: '3px solid var(--gold)',
        textAlign: 'center'
      }}>
        <div className="container">
          <span className="section-subtitle" style={{ color: 'var(--gold)' }}>
            <LotusIcon size={16} color="var(--gold)" />
            {t('पुण्य आहुति एवं दान', 'Devotional Contribution')}
          </span>
          <h1 style={{ color: 'var(--white)', fontSize: '2.5rem', marginBottom: '10px' }}>
            {t('दान एवं सहयोग — श्री मानस पीठ', 'Donate & Support — Shri Manas Peeth')}
          </h1>
          <p style={{ color: 'var(--gold-light)', fontSize: '1.1rem', maxWidth: '650px', margin: '0 auto' }}>
            {t(
              'गौ माता के संरक्षण, नित्य अन्नक्षेत्र, वेद पाठशाला एवं संत सेवा प्रकल्पों में आपका एक-एक दान पुण्यप्रद है',
              'Your humble offering supports holy cows, free community meals, Vedic Gurukul, and elderly saints'
            )}
          </p>
        </div>
      </div>

      <div className="container" style={{ marginTop: '50px' }}>
        {/* Main Grid: Bank Transfer & UPI QR */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
          gap: '40px',
          alignItems: 'stretch',
          marginBottom: '50px'
        }}>
          {/* Card 1: Direct Bank Transfer */}
          <div style={{
            background: 'var(--white)',
            borderRadius: 'var(--radius-lg)',
            padding: '36px',
            border: '2px solid var(--gold)',
            boxShadow: 'var(--shadow-md)',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between'
          }}>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '24px' }}>
                <div style={{ width: '48px', height: '48px', borderRadius: '50%', background: 'var(--gold-light)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <BankIcon size={24} color="var(--maroon)" />
                </div>
                <div>
                  <h3 style={{ fontSize: '1.3rem', color: 'var(--maroon)', margin: 0 }}>
                    {t('बैंक खाता विवरण', 'Direct Bank Transfer')}
                  </h3>
                  <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>RTGS / NEFT / IMPS</span>
                </div>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', fontSize: '0.95rem' }}>
                <div style={{ borderBottom: '1px solid #ECE6DE', paddingBottom: '10px' }}>
                  <span style={{ display: 'block', fontSize: '0.8rem', color: 'var(--text-muted)' }}>{t('खाता धारक का नाम (Account Name):', 'Account Holder Name:')}</span>
                  <b style={{ color: 'var(--maroon)', fontSize: '1.05rem' }}>{accountName}</b>
                </div>

                <div style={{ borderBottom: '1px solid #ECE6DE', paddingBottom: '10px' }}>
                  <span style={{ display: 'block', fontSize: '0.8rem', color: 'var(--text-muted)' }}>{t('बैंक का नाम (Bank Name):', 'Bank Name:')}</span>
                  <b>{bankName}</b>
                </div>

                <div style={{ borderBottom: '1px solid #ECE6DE', paddingBottom: '10px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div>
                    <span style={{ display: 'block', fontSize: '0.8rem', color: 'var(--text-muted)' }}>{t('खाता संख्या (Account Number):', 'Account Number:')}</span>
                    <b style={{ color: 'var(--saffron-dark)', fontSize: '1.15rem', letterSpacing: '1px' }}>{accountNumber}</b>
                  </div>
                  <button
                    onClick={() => copyToClipboard(accountNumber, 'acc')}
                    style={{
                      background: copiedField === 'acc' ? '#2E7D32' : 'var(--cream)',
                      color: copiedField === 'acc' ? '#FFF' : 'var(--maroon)',
                      border: '1px solid var(--gold)',
                      padding: '5px 12px',
                      borderRadius: '6px',
                      fontSize: '0.8rem',
                      fontWeight: 600
                    }}
                  >
                    {copiedField === 'acc' ? t('कॉपी हुआ!', 'Copied!') : t('कॉपी करें', 'Copy')}
                  </button>
                </div>

                <div style={{ borderBottom: '1px solid #ECE6DE', paddingBottom: '10px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div>
                    <span style={{ display: 'block', fontSize: '0.8rem', color: 'var(--text-muted)' }}>{t('IFSC कोड:', 'IFSC Code:')}</span>
                    <b style={{ fontSize: '1.05rem' }}>{ifscCode}</b>
                  </div>
                  <button
                    onClick={() => copyToClipboard(ifscCode, 'ifsc')}
                    style={{
                      background: copiedField === 'ifsc' ? '#2E7D32' : 'var(--cream)',
                      color: copiedField === 'ifsc' ? '#FFF' : 'var(--maroon)',
                      border: '1px solid var(--gold)',
                      padding: '5px 12px',
                      borderRadius: '6px',
                      fontSize: '0.8rem',
                      fontWeight: 600
                    }}
                  >
                    {copiedField === 'ifsc' ? t('कॉपी हुआ!', 'Copied!') : t('कॉपी करें', 'Copy')}
                  </button>
                </div>

                <div>
                  <span style={{ display: 'block', fontSize: '0.8rem', color: 'var(--text-muted)' }}>{t('शाखा (Branch Name):', 'Branch Name:')}</span>
                  <span>{branchName}</span>
                </div>
              </div>
            </div>

            <div style={{ marginTop: '24px', padding: '14px', background: 'var(--gold-light)', borderRadius: '8px', fontSize: '0.88rem', color: 'var(--brown)' }}>
              {t(
                'दान राशि प्रेषित करने के पश्चात पावती (Receipt) हेतु लेन-देन का विवरण व्हाट्सएप पर साझा करें।',
                'After completing the transfer, please share transaction reference on WhatsApp for official receipt.'
              )}
            </div>
          </div>

          {/* Card 2: UPI Apps & QR Code */}
          <div style={{
            background: 'var(--white)',
            borderRadius: 'var(--radius-lg)',
            padding: '36px',
            border: '2px solid var(--gold)',
            boxShadow: 'var(--shadow-md)',
            textAlign: 'center',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between'
          }}>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '12px', marginBottom: '20px' }}>
                <div style={{ width: '48px', height: '48px', borderRadius: '50%', background: 'var(--gold-light)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <QrCodeIcon size={24} color="var(--maroon)" />
                </div>
                <div style={{ textAlign: 'left' }}>
                  <h3 style={{ fontSize: '1.3rem', color: 'var(--maroon)', margin: 0 }}>
                    {t('UPI QR कोड द्वारा सहयोग', 'Pay via UPI QR Code')}
                  </h3>
                  <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>GPay / PhonePe / Paytm / BHIM</span>
                </div>
              </div>

              {/* QR Image - Crisp Pure White Card for Reliable Mobile Scanning */}
              <div style={{
                display: 'inline-block',
                padding: '16px',
                background: '#FFFFFF',
                border: '2.5px solid var(--gold)',
                borderRadius: '16px',
                boxShadow: '0 4px 16px rgba(0, 0, 0, 0.08)',
                marginBottom: '20px'
              }}>
                <div style={{ position: 'relative', width: 'min(250px, 68vw)', height: 'min(250px, 68vw)', margin: '0 auto' }}>
                  <Image
                    src={donationData?.qr_code_url || '/uploads/images/donation-phonepe-qr.png'}
                    alt="श्री मानस पीठ मानव सेवा चैरिटेबल ट्रस्ट PhonePe UPI QR कोड (9584303150)"
                    fill
                    unoptimized
                    style={{ objectFit: 'contain', imageRendering: 'crisp-edges' }}
                  />
                </div>
                <div style={{
                  marginTop: '10px',
                  fontSize: '1.1rem',
                  fontWeight: 800,
                  color: '#111111',
                  letterSpacing: '1px'
                }}>
                  {upiId}
                </div>
              </div>

              <div style={{ marginBottom: '16px' }}>
                <span style={{ display: 'block', fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '4px' }}>
                  {t('आधिकारिक PhonePe / UPI नंबर:', 'Official PhonePe / UPI Number:')}
                </span>
                <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
                  <span style={{
                    background: 'var(--gold-light)',
                    color: 'var(--maroon)',
                    padding: '8px 18px',
                    borderRadius: '25px',
                    fontWeight: 700,
                    fontSize: '1.05rem',
                    border: '1px solid var(--gold)'
                  }}>
                    {upiId}
                  </span>
                  <button
                    onClick={() => copyToClipboard(upiId, 'upi')}
                    style={{
                      background: copiedField === 'upi' ? '#2E7D32' : 'var(--saffron)',
                      color: '#FFF',
                      padding: '8px 14px',
                      borderRadius: '20px',
                      fontSize: '0.82rem',
                      fontWeight: 600
                    }}
                  >
                    {copiedField === 'upi' ? t('कॉपी हुआ!', 'Copied!') : t('कॉपी करें', 'Copy')}
                  </button>
                </div>
              </div>
            </div>

            <div style={{ borderTop: '1px solid #ECE6DE', paddingTop: '16px', fontSize: '0.88rem', color: 'var(--text-muted)' }}>
              {t('किसी भी UPI ऍप से तुरंत QR कोड स्कैन कर सीधे दान समर्पित करें।', 'Scan the QR code using any UPI mobile app to contribute directly.')}
            </div>
          </div>
        </div>

        {/* WhatsApp Receipt Helpline Callout */}
        <div style={{
          background: 'linear-gradient(135deg, var(--maroon) 0%, var(--maroon-dark) 100%)',
          color: 'var(--cream)',
          borderRadius: 'var(--radius-lg)',
          padding: '36px',
          border: '2px solid var(--gold)',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '20px'
        }}>
          <div>
            <h3 style={{ color: 'var(--gold-light)', fontSize: '1.4rem', marginBottom: '8px' }}>
              {t('दान रसीद एवं पावती हेतु संपर्क', 'Donation Receipt & Acknowledgment')}
            </h3>
            <p style={{ color: 'rgba(255, 248, 233, 0.85)', fontSize: '0.95rem', margin: 0, maxWidth: '600px' }}>
              {t(
                'दान राशि प्रेषित करने के पश्चात कृपया स्क्रीनशॉट अथवा UTR नंबर नाम एवं पते सहित हमारे व्हाट्सएप नंबर 9691290133 पर भेजें।',
                'Kindly share transaction screenshot along with your name and address on our WhatsApp helpline for official receipt.'
              )}
            </p>
          </div>

          <a
            href="https://wa.me/919691290133?text=Jai%20Shree%20Krishna!%20I%20have%20sent%20a%20donation%20to%20Shri%20Manas%20Peeth."
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '10px',
              background: '#25D366',
              color: '#FFFFFF',
              padding: '12px 24px',
              borderRadius: '30px',
              fontWeight: 700,
              fontSize: '1rem',
              boxShadow: '0 4px 12px rgba(37, 211, 102, 0.3)'
            }}
          >
            <WhatsAppIcon size={20} color="#FFFFFF" />
            <span>{t('व्हाट्सएप पर रसीद मांगें', 'WhatsApp Receipt Helpline')}</span>
          </a>
        </div>
      </div>
    </div>
  );
}
