import { describe, it, expect } from 'vitest';
import {
  gregorianToJalali,
  jalaliToGregorian,
  formatJalaliDate,
  toPersianNumbers,
  toEnglishNumbers,
  getJalaliMonthName,
  formatFullJalaliDate,
} from './dateUtils';

describe('Date Utils', () => {
  describe('gregorianToJalali', () => {
    it('should convert Gregorian date to Jalali correctly', () => {
      // 2024-11-26 should be 1403-09-05
      const result = gregorianToJalali('2024-11-26');
      expect(result).toBe('1403-09-05');
    });

    it('should handle edge cases', () => {
      // 2000-01-01 should be 1378-10-11
      const result = gregorianToJalali('2000-01-01');
      expect(result).toBe('1378-10-11');
    });
  });

  describe('jalaliToGregorian', () => {
    it('should convert Jalali date to Gregorian correctly', () => {
      // 1403-09-05 should be 2024-11-26
      const result = jalaliToGregorian('1403-09-05');
      expect(result).toBe('2024-11-26');
    });

    it('should handle edge cases', () => {
      // 1378-10-11 should be 2000-01-01
      const result = jalaliToGregorian('1378-10-11');
      expect(result).toBe('2000-01-01');
    });
  });

  describe('formatJalaliDate', () => {
    it('should format Jalali date correctly', () => {
      const result = formatJalaliDate('1403-09-05');
      expect(result).toBe('۱۴۰۳/۹/۵');
    });

    it('should pad month and day with zeros', () => {
      const result = formatJalaliDate('1403-01-01');
      expect(result).toBe('۱۴۰۳/۱/۱');
    });
  });

  describe('toPersianNumbers', () => {
    it('should convert English numbers to Persian', () => {
      expect(toPersianNumbers('1234567890')).toBe('۱۲۳۴۵۶۷۸۹۰');
    });

    it('should handle mixed strings', () => {
      expect(toPersianNumbers('Year 2024')).toBe('Year ۲۰۲۴');
    });
  });

  describe('toEnglishNumbers', () => {
    it('should convert Persian numbers to English', () => {
      expect(toEnglishNumbers('۱۲۳۴۵۶۷۸۹۰')).toBe('1234567890');
    });

    it('should convert Arabic numbers to English', () => {
      expect(toEnglishNumbers('٠١٢٣٤٥٦٧٨٩')).toBe('0123456789');
    });

    it('should handle mixed strings', () => {
      expect(toEnglishNumbers('سال ۱۴۰۳')).toBe('سال 1403');
    });
  });

  describe('getJalaliMonthName', () => {
    it('should return correct month names', () => {
      expect(getJalaliMonthName(1)).toBe('فروردین');
      expect(getJalaliMonthName(6)).toBe('شهریور');
      expect(getJalaliMonthName(12)).toBe('اسفند');
    });

    it('should handle invalid month numbers', () => {
      expect(getJalaliMonthName(13)).toBe('');
      expect(getJalaliMonthName(0)).toBe('');
    });
  });

  describe('formatFullJalaliDate', () => {
    it('should format full Jalali date with month name', () => {
      const result = formatFullJalaliDate('1403-01-15');
      expect(result).toContain('۱۴۰۳');
      expect(result).toContain('فروردین');
    });

    it('should handle different months', () => {
      const result = formatFullJalaliDate('1403-12-29');
      expect(result).toContain('اسفند');
    });
  });
});
