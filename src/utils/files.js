// Archivo: src/utils/files.js

import * as DocumentPicker from 'expo-document-picker';
import * as ImagePicker from 'expo-image-picker';

import {
  ALLOWED_EVIDENCE_EXTENSIONS,
  ALLOWED_EVIDENCE_MIME,
  EVIDENCE_MAX_BYTES,
  EVIDENCE_MAX_FILES,
} from '../types/api';

const MIME_BY_EXTENSION = {
  jpg: 'image/jpeg',
  jpeg: 'image/jpeg',
  png: 'image/png',
  webp: 'image/webp',
  mp4: 'video/mp4',
  webm: 'video/webm',
};

export const getExtension = (name = '') => {
  const clean = String(name).split('?')[0].split('#')[0];
  const parts = clean.split('.');
  return parts.length > 1 ? parts.pop().toLowerCase() : '';
};

const mimeFromExtension = (name) => MIME_BY_EXTENSION[getExtension(name)] ?? null;

export const formatBytes = (bytes = 0) => {
  if (bytes >= 1024 * 1024) return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  return `${Math.max(1, Math.round(bytes / 1024))} KB`;
};

/**
 * Unifica assets de ImagePicker y DocumentPicker a { uri, name, type, size }.
 */
export const normalizeAsset = (asset, fallbackName = 'archivo') => {
  const name = asset?.fileName || asset?.name || fallbackName;
  return {
    uri: asset?.uri,
    name,
    type: asset?.mimeType || mimeFromExtension(name) || 'application/octet-stream',
    size: asset?.fileSize ?? asset?.size ?? 0,
  };
};

export const validateEvidenceFiles = (files = []) => {
  if (!files.length) return null;
  if (files.length > EVIDENCE_MAX_FILES) {
    return `Puedes adjuntar máximo ${EVIDENCE_MAX_FILES} archivos.`;
  }
  for (const file of files) {
    const extension = getExtension(file.name);
    const mime = String(file.type || '').toLowerCase();
    const extensionOk = ALLOWED_EVIDENCE_EXTENSIONS.includes(extension);
    const mimeOk = ALLOWED_EVIDENCE_MIME.includes(mime);
    if (!extensionOk && !mimeOk) {
      return `Formato no permitido: ${file.name}. Usa jpg, jpeg, png, webp, mp4 o webm.`;
    }
    if (file.size > EVIDENCE_MAX_BYTES) {
      return `${file.name} pesa ${formatBytes(file.size)}. El límite es 20 MB por archivo.`;
    }
  }
  return null;
};

export const validatePhotoFile = (file, maxBytes) => {
  if (!file) return 'Selecciona una foto.';
  if (!String(file.type || '').startsWith('image/')) {
    return 'El archivo seleccionado debe ser una imagen.';
  }
  if (file.size > maxBytes) {
    return `La foto pesa ${formatBytes(file.size)}. El límite es ${formatBytes(maxBytes)}.`;
  }
  return null;
};

export const appendEvidencias = (formData, files = []) => {
  files.forEach((file) => {
    // RN requiere este objeto con uri/name/type; Axios construye el multipart.
    formData.append('evidencias[]', {
      uri: file.uri,
      name: file.name,
      type: file.type,
    });
  });
  return formData;
};

export const appendPhoto = (formData, fieldName, file) => {
  formData.append(fieldName, {
    uri: file.uri,
    name: file.name,
    type: file.type,
  });
  return formData;
};

const ensureMediaLibraryPermission = async () => {
  const result = await ImagePicker.requestMediaLibraryPermissionsAsync();
  if (!result.granted) throw new Error('Necesitas permitir el acceso a la galería.');
};

const ensureCameraPermission = async () => {
  const result = await ImagePicker.requestCameraPermissionsAsync();
  if (!result.granted) throw new Error('Necesitas permitir el uso de la cámara.');
};

/** Selecciona hasta 5 fotos/videos desde la galería. */
export const pickEvidencesFromLibrary = async () => {
  await ensureMediaLibraryPermission();
  const result = await ImagePicker.launchImageLibraryAsync({
    mediaTypes: ['images', 'videos'],
    allowsMultipleSelection: true,
    selectionLimit: EVIDENCE_MAX_FILES,
    quality: 0.8,
  });
  if (result.canceled || !result.assets?.length) return [];
  return result.assets.map((asset, index) =>
    normalizeAsset(asset, `evidencia_${index + 1}.jpg`),
  );
};

/** Toma una foto con la cámara (1 archivo). */
export const takeEvidencePhoto = async () => {
  await ensureCameraPermission();
  const result = await ImagePicker.launchCameraAsync({
    mediaTypes: ['images'],
    allowsEditing: true,
    quality: 0.8,
  });
  if (result.canceled || !result.assets?.length) return [];
  return [normalizeAsset(result.assets[0], 'evidencia.jpg')];
};

/** Selecciona archivos permitidos desde el proveedor de documentos del sistema. */
export const pickEvidencesFromDocuments = async () => {
  const result = await DocumentPicker.getDocumentAsync({
    type: [...ALLOWED_EVIDENCE_MIME],
    multiple: true,
    copyToCacheDirectory: true,
  });
  if (result.canceled || !result.assets?.length) return [];
  return result.assets.map((asset) => normalizeAsset(asset));
};

export const pickImageFromLibrary = async () => {
  await ensureMediaLibraryPermission();
  const result = await ImagePicker.launchImageLibraryAsync({
    mediaTypes: ['images'],
    allowsEditing: true,
    quality: 0.8,
  });
  if (result.canceled || !result.assets?.length) return null;
  return normalizeAsset(result.assets[0], 'foto.jpg');
};

export const takeImageWithCamera = async () => {
  await ensureCameraPermission();
  const result = await ImagePicker.launchCameraAsync({
    mediaTypes: ['images'],
    allowsEditing: true,
    quality: 0.8,
  });
  if (result.canceled || !result.assets?.length) return null;
  return normalizeAsset(result.assets[0], 'foto.jpg');
};
