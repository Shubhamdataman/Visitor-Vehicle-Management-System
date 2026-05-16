import { useLocation, useNavigate } from 'react-router-dom';
import { useEffect } from 'react';
import { Backdrop, CircularProgress, Paper } from '@mui/material';
import image from '../../../assets/images/login1.png';
import namaste from '../../../assets/images/namaste.png';
import dataman from '../../../assets/images/dataman.png';
const VisReceipt = () => {
  const { state } = useLocation();
  const { qrCode, name, contact, address, recId, visitorImage } = state || {};
  console.log('geCodeee', name, contact, address, recId);
  const navigate = useNavigate();
  useEffect(() => {
    if (recId) {
      const iframe = document.createElement('iframe');
      iframe.style.display = 'none';
      document.body.appendChild(iframe);

      const content = `
        <!DOCTYPE html>
        <html>
          <head>
             <style>
              body { font-family: Arial; padding: 10px; }
              .divider {border-top: 2px dashed #000;margin: 15px 0;}
              .thanks {
                  margin-top: 0px;
                  font-weight: bold;
                  font-size: 14px;
                  text-align:center;
              }
              .namaste {
                  font-size: 30px;
                  text-align:center;
              }
              .footer {
                  margin-top: 0px;
                  font-size: 10px;
                  font-weight: bold;
	                line-height: 0.3;
                  text-align:center;
              }
                    .visitor-img {
                width: 120px;
                height: 120px;
                object-fit: cover;
               
                margin-bottom: 10px;
                border: 2px solid #333;
              }
              .qr-code {
                width: 220px;
                height: 220px;
                margin: 10px auto;
              }
             
              @page { size: auto; margin: 0; }
            
            
             
            
            
            
            </style>
          </head>
          <body>
            ${generateReceiptContent(
              qrCode,
              name,
              contact,
              address,
              recId,
              visitorImage
            )}
            <script>
  window.onload = function() {
    setTimeout(() => {
      window.print();
    }, 1000);

    window.onafterprint = function() {
      setTimeout(() => {
        window.parent.postMessage('printComplete', '*');
      }, 500); // give browser time to flush
    };

    // Fallback: send message after X seconds if onafterprint doesn't fire
    setTimeout(() => {
      window.parent.postMessage('printComplete', '*');
    }, 10000);
  };
            </script>
          </body>
        </html>
      `;

      iframe.contentDocument?.open();
      iframe.contentDocument?.write(content);
      iframe.contentDocument?.close();

      const handler = (e) => {
        if (e.data === 'printComplete') {
          document.body.removeChild(iframe);
          window.removeEventListener('message', handler);
          navigate('/gate/con');
        }
      };
      window.addEventListener('message', handler);
    } else {
      navigate('/gate/con');
    }
  }, [qrCode, name, contact, address, recId, visitorImage]);

  return (
    <Paper
      elevation={5}
      sx={{
        p: 4,
        paddingTop: '10px',
        borderRadius: 5,
        background: 'rgba(255,255,255,0.5)',
        display: 'inline-table',
        height: 'max-content',
        width: ' 100vw',
      }}
    >
      <Backdrop open={true} sx={{ color: '#000', zIndex: 10 }}>
        <CircularProgress color="inherit" size="8rem" />
      </Backdrop>
    </Paper>
  );
};

const generateReceiptContent = (
  qrCode,
  name,
  contact,
  address,
  recId,
  visitorImage
) => {
  return `

  <div class="receipt" style="font-family: Arial, sans-serif; max-width: 600px; margin: auto;">
          <h2 style="font-size: 18px;margin-bottom: 0;font-weight: bold;text-align:center;">
           Dataman Gate Package
          </h2>
          <div style="font-size: 9px;text-align:center;">
           <strong>25/16,Kanpur-208001</strong>
          </div>
          <div class="divider" style="margin-bottom: 6px;margin-top: 24px;"></div>
          <div style="text-align: center;font-weight: bold;font-size: 12px;text-align:center;"><i>Visitor Gate Pass Receipt</i></div>
          <div class="divider" style="margin-top: 6px;margin-bottom: 10px"></div>
          <div style="text-align: left;display: flex;flex-direction: row;justify-content: space-between;font-size: 9px;">
            <div style="text-align: left;display: inline-block;width:250px;"><strong>Date & Time:</strong> <br><strong>${new Date()
              .toLocaleDateString('en-GB', {
                day: '2-digit',
                month: 'short',
                year: 'numeric',
              })
              .replace(/ /g, '-')}</strong>
</div>
           
          </div>
          <div class="divider" style="margin-top: 10px;"></div>
          <div class="namaste">
          <img src="data:image/png;base64,${visitorImage}" alt="Visitor" class="visitor-img" />
          </div>
          <div style="text-align: left;display: flex;flex-direction: column;font-size: 10px;line-height: 1.8;">

          <div style="text-align: left;display: flex;flex-direction: row;justify-content: space-between;">
            <strong style="width: 135px;">Name:</strong>
            <span style="text-align:right;width: calc(100% - 135px);"><strong>${
              name || ''
            }</strong></span>
          </div>
          <div style="text-align: left;display: flex;flex-direction: row;justify-content: space-between;">
            <strong style="width: 135px;">Contact No:</strong>
            <span style="text-align:right;width: calc(100% - 135px);"><strong>${
              contact || ''
            }</strong></span>
          </div>
          <div style="text-align: left;display: flex;flex-direction: row;justify-content: space-between;">
            <strong style="width: 135px;">Address</strong>
            <span style="text-align:right;width: calc(100% - 135px);"><strong>${
              address || ''
            }</strong></span>
          </div>
          </div>
          <div class="divider" style="margin-top: 10px;"></div>
          <div class="namaste">
           <img src="data:image/png;base64,${qrCode}" alt="QR Code" class="qr-code" />
           </div>
           <div class="namaste">
             <h6>Slip No: ${recId || ''}</h6>
             </div>
          <div class="divider" style="margin-top: 22px;"></div>
          <div class="namaste"><img src="${namaste}" style="width:50px;margin:auto;text-align:center;"/></div>
          <div class="thanks">THANK YOU FOR YOUR VISIT</div>
          <div class="divider"></div><div class="footer"><img src="${dataman}" style="width:60px;margin:auto;text-align:center;"/><br>A Dataman Software</div>
      </div>
  
  `;
};
export default VisReceipt;
