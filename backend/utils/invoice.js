// Invoice generation utility

export const generateInvoiceNumber = (type = 'INV') => {
    const date = new Date();
    const year = date.getFullYear().toString().slice(-2);
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const random = Math.floor(10000 + Math.random() * 90000);
    return `${type}${year}${month}${random}`;
};

export const generateInvoiceHTML = (booking, user, vehicle) => {
    const invoiceDate = new Date().toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
    });

    const pickupDate = new Date(booking.pickupDate).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
    });

    const dropoffDate = new Date(booking.dropoffDate).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
    });

    return `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="UTF-8">
      <title>Invoice - ${booking.invoiceNumber}</title>
      <style>
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body { font-family: 'Segoe UI', Arial, sans-serif; color: #1e293b; line-height: 1.6; }
        .invoice { max-width: 800px; margin: 0 auto; padding: 40px; }
        .header { display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 40px; padding-bottom: 20px; border-bottom: 2px solid #e2e8f0; }
        .logo { font-size: 28px; font-weight: bold; color: #1E40AF; }
        .logo span { color: #F59E0B; }
        .invoice-info { text-align: right; }
        .invoice-number { font-size: 24px; font-weight: bold; color: #1E40AF; }
        .invoice-date { color: #64748b; margin-top: 5px; }
        .parties { display: flex; justify-content: space-between; margin-bottom: 40px; }
        .party { width: 45%; }
        .party-title { font-size: 12px; text-transform: uppercase; color: #64748b; margin-bottom: 10px; font-weight: 600; }
        .party-name { font-size: 18px; font-weight: 600; margin-bottom: 5px; }
        .party-details { color: #64748b; font-size: 14px; }
        .details-table { width: 100%; border-collapse: collapse; margin-bottom: 30px; }
        .details-table th { background: #1E40AF; color: white; padding: 12px 15px; text-align: left; font-weight: 600; }
        .details-table td { padding: 15px; border-bottom: 1px solid #e2e8f0; }
        .details-table tr:nth-child(even) { background: #f8fafc; }
        .vehicle-info { background: #f1f5f9; padding: 20px; border-radius: 8px; margin-bottom: 30px; }
        .vehicle-title { font-size: 18px; font-weight: 600; margin-bottom: 10px; color: #1E40AF; }
        .summary { margin-left: auto; width: 300px; }
        .summary-row { display: flex; justify-content: space-between; padding: 10px 0; border-bottom: 1px solid #e2e8f0; }
        .summary-row.total { border-top: 2px solid #1E40AF; border-bottom: none; font-size: 20px; font-weight: bold; color: #1E40AF; padding-top: 15px; }
        .footer { margin-top: 50px; padding-top: 20px; border-top: 1px solid #e2e8f0; text-align: center; color: #64748b; font-size: 12px; }
        .status { display: inline-block; padding: 5px 15px; border-radius: 20px; font-size: 12px; font-weight: 600; text-transform: uppercase; }
        .status.paid { background: #dcfce7; color: #16a34a; }
        .status.pending { background: #fef3c7; color: #d97706; }
        @media print { body { print-color-adjust: exact; -webkit-print-color-adjust: exact; } }
      </style>
    </head>
    <body>
      <div class="invoice">
        <div class="header">
          <div>
            <div class="logo">🚗 Auto<span>Fleet</span> Pro</div>
            <p style="color: #64748b; margin-top: 5px;">Premium Vehicle Rental Services</p>
          </div>
          <div class="invoice-info">
            <div class="invoice-number">${booking.invoiceNumber}</div>
            <div class="invoice-date">Date: ${invoiceDate}</div>
            <div style="margin-top: 10px;">
              <span class="status ${booking.paymentStatus === 'paid' ? 'paid' : 'pending'}">
                ${booking.paymentStatus}
              </span>
            </div>
          </div>
        </div>

        <div class="parties">
          <div class="party">
            <div class="party-title">Bill To</div>
            <div class="party-name">${user.name}</div>
            <div class="party-details">
              ${user.email}<br>
              ${user.phone || 'N/A'}<br>
              ${user.address?.street || ''} ${user.address?.city || ''}<br>
              ${user.address?.state || ''} ${user.address?.zipCode || ''}
            </div>
          </div>
          <div class="party" style="text-align: right;">
            <div class="party-title">Booking Details</div>
            <div class="party-details">
              <strong>Booking #:</strong> ${booking.bookingNumber}<br>
              <strong>Pickup:</strong> ${pickupDate}<br>
              <strong>Drop-off:</strong> ${dropoffDate}<br>
              <strong>Location:</strong> ${booking.pickupLocation}
            </div>
          </div>
        </div>

        <div class="vehicle-info">
          <div class="vehicle-title">Vehicle Details</div>
          <p><strong>${vehicle.year} ${vehicle.make} ${vehicle.model}</strong></p>
          <p style="color: #64748b;">
            ${vehicle.category} • ${vehicle.transmission} • ${vehicle.fuelType} • ${vehicle.seats} Seats<br>
            License Plate: ${vehicle.licensePlate}
          </p>
        </div>

        <table class="details-table">
          <thead>
            <tr>
              <th>Description</th>
              <th style="text-align: center;">Days</th>
              <th style="text-align: right;">Rate/Day</th>
              <th style="text-align: right;">Amount</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Vehicle Rental - ${vehicle.make} ${vehicle.model}</td>
              <td style="text-align: center;">${booking.totalDays}</td>
              <td style="text-align: right;">$${booking.pricePerDay.toFixed(2)}</td>
              <td style="text-align: right;">$${booking.subtotal.toFixed(2)}</td>
            </tr>
            ${booking.extras?.insurance ? `
            <tr>
              <td>Insurance Coverage</td>
              <td style="text-align: center;">${booking.totalDays}</td>
              <td style="text-align: right;">$15.00</td>
              <td style="text-align: right;">$${(15 * booking.totalDays).toFixed(2)}</td>
            </tr>
            ` : ''}
            ${booking.extras?.gps ? `
            <tr>
              <td>GPS Navigation</td>
              <td style="text-align: center;">${booking.totalDays}</td>
              <td style="text-align: right;">$5.00</td>
              <td style="text-align: right;">$${(5 * booking.totalDays).toFixed(2)}</td>
            </tr>
            ` : ''}
          </tbody>
        </table>

        <div class="summary">
          <div class="summary-row">
            <span>Subtotal</span>
            <span>$${booking.subtotal.toFixed(2)}</span>
          </div>
          <div class="summary-row">
            <span>Taxes (10%)</span>
            <span>$${booking.taxes.toFixed(2)}</span>
          </div>
          ${booking.discount > 0 ? `
          <div class="summary-row">
            <span>Discount</span>
            <span style="color: #16a34a;">-$${booking.discount.toFixed(2)}</span>
          </div>
          ` : ''}
          <div class="summary-row total">
            <span>Total</span>
            <span>$${booking.totalAmount.toFixed(2)}</span>
          </div>
        </div>

        <div class="footer">
          <p><strong>AutoFleet Pro</strong> - Premium Vehicle Rental Services</p>
          <p>Thank you for choosing us! For any queries, contact support@autofleetpro.com</p>
          <p style="margin-top: 10px;">This is a computer-generated invoice and does not require a signature.</p>
        </div>
      </div>
    </body>
    </html>
  `;
};

export const generateServiceInvoiceHTML = (appointment, user, serviceType) => {
    const invoiceDate = new Date().toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
    });

    return `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="UTF-8">
      <title>Service Invoice - ${appointment.invoiceNumber}</title>
      <style>
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body { font-family: 'Segoe UI', Arial, sans-serif; color: #1e293b; line-height: 1.6; }
        .invoice { max-width: 800px; margin: 0 auto; padding: 40px; }
        .header { display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 40px; padding-bottom: 20px; border-bottom: 2px solid #e2e8f0; }
        .logo { font-size: 28px; font-weight: bold; color: #1E40AF; }
        .logo span { color: #F59E0B; }
        .invoice-info { text-align: right; }
        .invoice-number { font-size: 24px; font-weight: bold; color: #1E40AF; }
        .details-table { width: 100%; border-collapse: collapse; margin-bottom: 30px; }
        .details-table th { background: #1E40AF; color: white; padding: 12px 15px; text-align: left; }
        .details-table td { padding: 15px; border-bottom: 1px solid #e2e8f0; }
        .summary { margin-left: auto; width: 300px; }
        .summary-row { display: flex; justify-content: space-between; padding: 10px 0; border-bottom: 1px solid #e2e8f0; }
        .summary-row.total { border-top: 2px solid #1E40AF; font-size: 20px; font-weight: bold; color: #1E40AF; }
        .footer { margin-top: 50px; text-align: center; color: #64748b; font-size: 12px; }
      </style>
    </head>
    <body>
      <div class="invoice">
        <div class="header">
          <div>
            <div class="logo">🔧 Auto<span>Fleet</span> Pro Service</div>
            <p style="color: #64748b;">Professional Vehicle Service Center</p>
          </div>
          <div class="invoice-info">
            <div class="invoice-number">${appointment.invoiceNumber}</div>
            <div style="color: #64748b;">Date: ${invoiceDate}</div>
          </div>
        </div>

        <div style="margin-bottom: 30px;">
          <h3>Customer: ${user.name}</h3>
          <p style="color: #64748b;">${user.email}</p>
        </div>

        <div style="background: #f1f5f9; padding: 20px; border-radius: 8px; margin-bottom: 30px;">
          <h4 style="color: #1E40AF;">Vehicle</h4>
          <p><strong>${appointment.vehicle.year} ${appointment.vehicle.make} ${appointment.vehicle.model}</strong></p>
          <p style="color: #64748b;">License: ${appointment.vehicle.licensePlate}</p>
        </div>

        <table class="details-table">
          <thead>
            <tr>
              <th>Service</th>
              <th style="text-align: right;">Amount</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>${serviceType.name}</td>
              <td style="text-align: right;">$${appointment.laborCost.toFixed(2)}</td>
            </tr>
            ${appointment.partsUsed?.map(part => `
            <tr>
              <td>${part.name} (x${part.quantity})</td>
              <td style="text-align: right;">$${(part.unitPrice * part.quantity).toFixed(2)}</td>
            </tr>
            `).join('') || ''}
          </tbody>
        </table>

        <div class="summary">
          <div class="summary-row">
            <span>Labor</span>
            <span>$${appointment.laborCost.toFixed(2)}</span>
          </div>
          <div class="summary-row">
            <span>Parts</span>
            <span>$${appointment.partsCost.toFixed(2)}</span>
          </div>
          <div class="summary-row total">
            <span>Total</span>
            <span>$${appointment.finalCost.toFixed(2)}</span>
          </div>
        </div>

        <div class="footer">
          <p><strong>AutoFleet Pro Service Center</strong></p>
          <p>Thank you for your business!</p>
        </div>
      </div>
    </body>
    </html>
  `;
};
