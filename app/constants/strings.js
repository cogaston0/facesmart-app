export const ANALYSIS_DISCLAIMER = 'For informational purposes only. Not a medical diagnosis.';

export const strings = {
  en: {
    title: 'Bilingual facial analysis starter',
    subtitle:
      'Choose a photo, send it securely to your backend, and review beginner-friendly skincare and grooming insights.',
    disclaimerLabel: 'Important disclaimer',
    disclaimer: ANALYSIS_DISCLAIMER,
    imageCardTitle: 'Upload a face photo',
    imageCardDescription:
      'Use a well-lit, front-facing image. The app sends the image to your backend, not directly to Anthropic.',
    pickImage: 'Choose from gallery',
    takePhoto: 'Use camera',
    analyze: 'Analyze face',
    loading: 'Analyzing...',
    loadingDescription: 'Your image is being prepared and analyzed securely.',
    resultTitle: 'Analysis result',
    permissionTitle: 'Permission needed',
    libraryPermissionDenied: 'Photo library access is required to choose an image.',
    cameraPermissionDenied: 'Camera access is required to take a photo.',
    noImageError: 'Please select or capture an image before requesting analysis.',
    base64Error: 'The selected image could not be prepared. Please try another image.',
    imageTooLarge: 'Image size exceeds 5MB. Please choose a smaller image.',
    genericError: 'Something went wrong. Please try again.',
  },
  es: {
    title: 'Inicio bilingüe para análisis facial',
    subtitle:
      'Elige una foto, envíala de forma segura a tu backend y revisa sugerencias simples de cuidado facial y arreglo personal.',
    disclaimerLabel: 'Aviso importante',
    disclaimer: 'Solo con fines informativos. No es un diagnóstico médico.',
    imageCardTitle: 'Sube una foto del rostro',
    imageCardDescription:
      'Usa una imagen frontal con buena luz. La app envía la imagen a tu backend, no directamente a Anthropic.',
    pickImage: 'Elegir de la galería',
    takePhoto: 'Usar cámara',
    analyze: 'Analizar rostro',
    loading: 'Analizando...',
    loadingDescription: 'Tu imagen se está preparando y analizando de forma segura.',
    resultTitle: 'Resultado del análisis',
    permissionTitle: 'Permiso necesario',
    libraryPermissionDenied: 'Se necesita acceso a la galería para elegir una imagen.',
    cameraPermissionDenied: 'Se necesita acceso a la cámara para tomar una foto.',
    noImageError: 'Selecciona o toma una imagen antes de solicitar el análisis.',
    base64Error: 'No se pudo preparar la imagen seleccionada. Prueba con otra imagen.',
    imageTooLarge: 'El tamaño de la imagen excede 5MB. Elige una imagen más pequeña.',
    genericError: 'Ocurrió un problema. Inténtalo de nuevo.',
  },
};
