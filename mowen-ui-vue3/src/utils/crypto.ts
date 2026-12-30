import CryptoJS from 'crypto-js';
import constant from './constant';

/**
 * AES 加密
 * @param {string} plainText - 明文
 * @returns {string} 加密后的字符串
 * @author ZhangShuang
 * @date 2026-12-29
 */
export function encrypt(plainText: string): string {
  const options = {
    mode: CryptoJS.mode.ECB,
    padding: CryptoJS.pad.Pkcs7
  };
  const key = CryptoJS.enc.Utf8.parse(constant.cryptojs_key);
  const encryptedData = CryptoJS.AES.encrypt(plainText, key, options);
  return encryptedData.toString().replace(/\//g, '_').replace(/\+/g, '-');
}

/**
 * AES 解密
 * @param {string} encryptedBase64Str - 密文字符串
 * @returns {string} 解密后的明文
 * @author ZhangShuang
 * @date 2026-12-29
 */
export function decrypt(encryptedBase64Str: string): string {
  const val = encryptedBase64Str.replace(/-/g, '+').replace(/_/g, '/');
  const options = {
    mode: CryptoJS.mode.ECB,
    padding: CryptoJS.pad.Pkcs7
  };
  const key = CryptoJS.enc.Utf8.parse(constant.cryptojs_key);
  const decryptedData = CryptoJS.AES.decrypt(val, key, options);
  return CryptoJS.enc.Utf8.stringify(decryptedData);
}
