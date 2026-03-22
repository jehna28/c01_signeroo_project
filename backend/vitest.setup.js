// Set up test environment variables
process.env.JWT_SECRET = 'test-secret-key-123';
process.env.SUPABASE_URL = 'https://test-supabase-url.supabase.co';
process.env.SUPABASE_SECRET_KEY = 'test-supabase-secret-key';
process.env.OPENROUTER_API_KEY = 'test-openrouter-key';
process.env.DEEPGRAM_API_KEY = 'test-deepgram-key';

global.fetch = vi.fn();