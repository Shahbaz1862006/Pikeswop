export const translations = {
  en: {
    // Disclosure Screen (Merchant)
    depositTitle: 'Deposit Fiat via Crypto Bridge',
    depositDescription: 'To provide you with a secure and instant funding experience, your UPI/Netbanking deposit will be processed via our digital asset partner, Pikeswop. By proceeding, you will use your fiat funds to purchase crypto-credits, which will be instantly credited to your trading account.',
    proceedButton: 'Proceed to Pikeswop',

    // Payment Verification Screen (Pikeswop)
    paymentInstruction: 'Please complete your payment using the provided UPI ID or Bank Details. After completing the transfer in your banking app, you must enter your Reference ID (UTR or Transaction Number) below to verify your purchase and unlock your credits.',
    referencePlaceholder: 'Enter 12-digit Reference Number',
    verifyButton: 'Verify Payment',
    invalidReference: 'Invalid Reference Number. Please check your banking receipt and try again.',
    enterValidReference: 'Please enter a valid Reference ID.',
    noMatchingTransaction: "We couldn't find a matching transaction. Please verify the ID or contact support if the issue persists.",
    sessionExpiring: "Your session is about to expire. Please refresh the page to ensure the exchange rate remains accurate.",
    refreshSession: 'Refresh Session',

    // Decision Hub
    successTitle: 'Crypto Purchased Successfully!',
    successMessage: 'Your fiat payment has been verified. Your digital assets are now available in your Pikeswop temporary vault. How would you like to proceed?',
    optionA: 'Send to Merchant',
    optionASubtext: 'Instant credit to your Forex trading account. No additional fees or verification required.',
    optionB: 'Withdraw to Private Wallet',
    optionBSubtext: 'Requires Pikeswop Account Creation and Full Identity Verification (KYC). Additional network and processing fees will apply.',
    confirmMerchant: 'Confirm Deposit to Merchant',
    withdrawWallet: 'Withdraw to External Wallet',
    recommended: 'Recommended',

    // Path A Confirmation (inline)
    transferComplete: 'Transfer Complete!',
    transferMessage: 'Your funds have been successfully sent to the merchant. Your trading balance will update momentarily.',
    goToMerchant: 'Go to Merchant Cabinet',

    // Path B Confirmation (inline)
    verificationRequired: 'Identity Verification Required',
    verificationMessage: 'To withdraw funds to an external wallet, you must first create a Pikeswop account and complete a 2-minute KYC verification. Standard blockchain network fees will be deducted from your total.',
    createAccount: 'Create & Verify Pikeswop Account',

    // Common
    verifying: 'Verifying...',
    processing: 'Processing...',
  },
  es: {
    depositTitle: 'Depositar Fiat a través del Puente Cripto',
    depositDescription: 'Para brindarle una experiencia de financiación segura e instantánea, su depósito UPI/Banca en línea se procesará a través de nuestro socio de activos digitales, Pikeswop. Al continuar, utilizará sus fondos fiduciarios para comprar créditos cripto, que se acreditarán instantáneamente en su cuenta de trading.',
    proceedButton: 'Continuar a Pikeswop',

    paymentInstruction: 'Complete su pago utilizando el ID UPI o los datos bancarios proporcionados. Después de completar la transferencia en su aplicación bancaria, debe ingresar su ID de referencia (UTR o Número de transacción) a continuación para verificar su compra y desbloquear sus créditos.',
    referencePlaceholder: 'Ingrese el número de referencia de 12 dígitos',
    verifyButton: 'Verificar Pago',
    invalidReference: 'Número de referencia inválido. Verifique su recibo bancario e intente nuevamente.',
    enterValidReference: 'Por favor ingrese un ID de referencia válido.',
    noMatchingTransaction: 'No pudimos encontrar una transacción coincidente. Verifique el ID o contacte a soporte si el problema persiste.',
    sessionExpiring: 'Su sesión está por expirar. Actualice la página para asegurar que el tipo de cambio siga siendo preciso.',
    refreshSession: 'Actualizar Sesión',

    successTitle: '¡Cripto Comprado Exitosamente!',
    successMessage: 'Su pago fiduciario ha sido verificado. Sus activos digitales están ahora disponibles en su bóveda temporal de Pikeswop.',
    optionA: 'Enviar al Comerciante',
    optionASubtext: 'Crédito instantáneo a su cuenta de trading Forex. Sin tarifas adicionales ni verificación requerida.',
    optionB: 'Retirar a Billetera Privada',
    optionBSubtext: 'Requiere creación de cuenta Pikeswop y verificación de identidad completa (KYC). Se aplican tarifas de red y procesamiento adicionales.',
    confirmMerchant: 'Confirmar Depósito al Comerciante',
    withdrawWallet: 'Retirar a Billetera Externa',
    recommended: 'Recomendado',

    transferComplete: '¡Transferencia Completa!',
    transferMessage: 'Sus fondos han sido enviados exitosamente al comerciante. Su saldo de trading se actualizará en breve.',
    goToMerchant: 'Ir al Gabinete del Comerciante',

    verificationRequired: 'Verificación de Identidad Requerida',
    verificationMessage: 'Para retirar fondos a una billetera externa, primero debe crear una cuenta Pikeswop y completar una verificación KYC de 2 minutos. Las tarifas estándar de la red blockchain se deducirán de su total.',
    createAccount: 'Crear y Verificar Cuenta Pikeswop',

    verifying: 'Verificando...',
    processing: 'Procesando...',
  },
};
