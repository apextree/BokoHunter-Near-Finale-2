// ─── Mocks ───
const mockUpload = jest.fn();
const mockGetPublicUrl = jest.fn();

jest.mock('../../../supabase.js', () => ({
  supabase: {
    storage: {
      from: jest.fn(() => ({
        upload: mockUpload,
        getPublicUrl: mockGetPublicUrl,
      })),
    },
  },
}));

import { uploadImage } from '../imageUploadService';
import { supabase } from '../../../supabase.js';

// ─── Helpers ───
const FAKE_URI = 'file:///data/photo.jpg';
const FAKE_BLOB = { size: 1024, type: 'image/jpeg', close: jest.fn() };
const FAKE_PUBLIC_URL = 'https://prhlcalowutixpzlksdd.supabase.co/storage/v1/object/public/post-images/uploads/123_abc.jpg';

beforeEach(() => {
  jest.clearAllMocks();
  global.fetch = jest.fn().mockResolvedValue({ blob: () => Promise.resolve(FAKE_BLOB) });
  mockUpload.mockResolvedValue({ error: null });
  mockGetPublicUrl.mockReturnValue({ data: { publicUrl: FAKE_PUBLIC_URL } });
});

// ─────────────────────── Tests ───────────────────────
describe('imageUploadService', () => {
  // ─── 1. URI-to-Blob Conversion ───
  describe('URI-to-Blob conversion', () => {
    it('fetches the local URI to produce a blob', async () => {
      await uploadImage(FAKE_URI);

      expect(global.fetch).toHaveBeenCalledWith(FAKE_URI);
    });

    it('returns an error when fetch rejects', async () => {
      global.fetch = jest.fn().mockRejectedValue(new Error('Network request failed'));

      const result = await uploadImage(FAKE_URI);

      expect(result).toEqual({ success: false, error: 'Network request failed' });
    });
  });

  // ─── 2. Unique Filename Generation ───
  describe('unique filename generation', () => {
    it('uploads to the "uploads/" directory with a .jpg extension', async () => {
      await uploadImage(FAKE_URI);

      const filePath = mockUpload.mock.calls[0][0];
      expect(filePath).toMatch(/^uploads\/.+\.jpg$/);
    });

    it('generates a different path on each invocation', async () => {
      await uploadImage(FAKE_URI);
      await uploadImage(FAKE_URI);

      const firstPath = mockUpload.mock.calls[0][0];
      const secondPath = mockUpload.mock.calls[1][0];
      expect(firstPath).not.toBe(secondPath);
    });
  });

  // ─── 3. Supabase Storage Upload ───
  describe('Supabase storage upload', () => {
    it('calls supabase.storage.from with the correct bucket name', async () => {
      await uploadImage(FAKE_URI);

      expect(supabase.storage.from).toHaveBeenCalledWith('post-images');
    });

    it('passes the blob with contentType and upsert:false', async () => {
      await uploadImage(FAKE_URI);

      const [, blob, options] = mockUpload.mock.calls[0];
      expect(blob).toBe(FAKE_BLOB);
      expect(options).toEqual({ contentType: 'image/jpeg', upsert: false });
    });
  });

  // ─── 4. Success Response ───
  describe('successful upload', () => {
    it('returns success:true with the public URL', async () => {
      const result = await uploadImage(FAKE_URI);

      expect(result).toEqual({ success: true, publicUrl: FAKE_PUBLIC_URL });
    });

    it('retrieves the public URL for the uploaded file path', async () => {
      await uploadImage(FAKE_URI);

      const uploadedPath = mockUpload.mock.calls[0][0];
      expect(mockGetPublicUrl).toHaveBeenCalledWith(uploadedPath);
    });
  });

  // ─── 5. Error Handling ───
  describe('error handling', () => {
    it('returns success:false when supabase upload reports an error', async () => {
      mockUpload.mockResolvedValue({ error: { message: 'Bucket not found' } });

      const result = await uploadImage(FAKE_URI);

      expect(result).toEqual({ success: false, error: 'Bucket not found' });
    });

    it('does not fetch the public URL when upload fails', async () => {
      mockUpload.mockResolvedValue({ error: { message: 'Bucket not found' } });

      await uploadImage(FAKE_URI);

      expect(mockGetPublicUrl).not.toHaveBeenCalled();
    });

    it('returns success:false when blob conversion throws', async () => {
      global.fetch = jest.fn().mockResolvedValue({
        blob: () => Promise.reject(new Error('File not found')),
      });

      const result = await uploadImage(FAKE_URI);

      expect(result).toEqual({ success: false, error: 'File not found' });
    });
  });

  // ─── 6. Blob Cleanup ───
  describe('blob cleanup', () => {
    it('calls blob.close() after a successful upload', async () => {
      await uploadImage(FAKE_URI);

      expect(FAKE_BLOB.close).toHaveBeenCalledTimes(1);
    });

    it('calls blob.close() even when upload fails', async () => {
      mockUpload.mockResolvedValue({ error: { message: 'Permission denied' } });

      await uploadImage(FAKE_URI);

      expect(FAKE_BLOB.close).toHaveBeenCalledTimes(1);
    });

    it('does not throw when blob has no close method', async () => {
      global.fetch = jest.fn().mockResolvedValue({
        blob: () => Promise.resolve({ size: 512, type: 'image/jpeg' }),
      });

      const result = await uploadImage(FAKE_URI);

      expect(result).toEqual({ success: true, publicUrl: FAKE_PUBLIC_URL });
    });
  });
});
