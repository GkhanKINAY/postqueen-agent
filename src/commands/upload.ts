import { PostQueenAPI } from '../api';
import { getConfig } from '../config';
import { readFileSync } from 'fs';
import { basename } from 'path';

export async function uploadFile(args: any) {
  const config = getConfig();
  const api = new PostQueenAPI(config);

  if (!args.file) {
    console.error('❌ File path is required');
    process.exit(1);
  }

  try {
    const fileBuffer = readFileSync(args.file);
    // The local file's own name: PostQueen keeps it as the media's original
    // name from v3.6.200, so media:list --search finds the file by it. On
    // Windows, basename splits at backslashes too.
    const filename = basename(args.file) || 'file';

    const result = await api.upload(fileBuffer, filename);
    console.log('✅ File uploaded successfully!');
    console.log(JSON.stringify(result, null, 2));
    return result;
  } catch (error: any) {
    console.error('❌ Failed to upload file:', error.message);
    process.exit(1);
  }
}
