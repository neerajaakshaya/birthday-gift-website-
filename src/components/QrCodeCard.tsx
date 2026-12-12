import React, { useEffect, useState } from 'react';
import QRCode from 'qrcode';
import { MaterialIcon } from './MaterialIcon';

interface QrCodeCardProps {
  url: string;
  slug: string;
  recipientName: string;
}

export const QrCodeCard: React.FC<QrCodeCardProps> = ({ url, slug, recipientName }) => {
  const [dataUrl, setDataUrl] = useState<string>('');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    let active = true;
    QRCode.toDataURL(url, {
      width: 240,
      margin: 2,
      color: {
        dark: '#31032C',
        light: '#FDF9F6',
      },
      errorCorrectionLevel: 'M',
    })
      .then((res) => {
        if (active) setDataUrl(res);
      })
      .catch(() => {
        if (active) setDataUrl('');
      });

    return () => {
      active = false;
    };
  }, [url]);

  const handleDownloadQr = () => {
    if (!dataUrl) return;
    const link = document.createElement('a');
    link.href = dataUrl;
    link.download = `everafter-${slug || 'gift'}-qr.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleCopyUrl = () => {
    navigator.clipboard?.writeText(url).catch(() => {});
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="rounded-2xl bg-warm-ivory/95 border border-champagne-gold/45 p-5 flex flex-col sm:flex-row items-center gap-5 shadow-sm">
      <div className="w-32 h-32 rounded-xl bg-light-surface-container-lowest border border-light-outline-variant/50 p-2 flex items-center justify-center shrink-0 shadow-inner">
        {dataUrl ? (
          <img
            src={dataUrl}
            alt={`Scannable QR code for ${recipientName}'s digital gift`}
            className="w-full h-full object-contain rounded-lg"
          />
        ) : (
          <MaterialIcon name="qr_code_2" className="text-display-md text-light-primary" />
        )}
      </div>

      <div className="flex-1 flex flex-col gap-2 text-center sm:text-left min-w-0">
        <div className="flex flex-col gap-0.5">
          <span className="font-label text-label-sm text-light-secondary uppercase tracking-wider">
            Scannable Gift QR Code
          </span>
          <p className="font-body text-body-sm text-light-on-surface-variant">
            Print on a card or share directly—scanning opens {recipientName}&apos;s personalised gift instantly.
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2.5 pt-1">
          <button
            type="button"
            onClick={handleDownloadQr}
            disabled={!dataUrl}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-light-primary text-light-on-primary font-label text-label-sm hover:bg-light-primary-container transition-colors disabled:opacity-50"
          >
            <MaterialIcon name="download" className="text-body-sm text-champagne-gold" />
            <span>Download QR PNG</span>
          </button>

          <button
            type="button"
            onClick={handleCopyUrl}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-light-surface-container-lowest border border-light-outline-variant text-light-primary font-label text-label-sm hover:bg-soft-lavender transition-colors"
          >
            <MaterialIcon name={copied ? 'check' : 'content_copy'} className="text-body-sm" />
            <span>{copied ? 'Copied URL' : 'Copy Live URL'}</span>
          </button>
        </div>
      </div>
    </div>
  );
};
